const http = require('node:http');

const SUPPORTED_CASES = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];

function parseRequestUrl(reqUrl) {
  const parsedUrl = new URL(reqUrl || '/', 'http://localhost');
  const textToConvert = parsedUrl.pathname.slice(1);
  const toCase = parsedUrl.searchParams.get('toCase');

  return { textToConvert, toCase };
}

function validateRequest(textToConvert, toCase) {
  const errors = [];

  if (!textToConvert) {
    errors.push({
      message:
        // eslint-disable-next-line max-len
        'Text to convert is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
    });
  }

  if (!toCase) {
    errors.push({
      message:
        // eslint-disable-next-line max-len
        '"toCase" query param is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
    });
  } else if (!SUPPORTED_CASES.includes(toCase)) {
    errors.push({
      message:
        // eslint-disable-next-line max-len
        'This case is not supported. Available cases: SNAKE, KEBAB, CAMEL, PASCAL, UPPER.',
    });
  }

  return errors;
}

function createServer() {
  return http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const { textToConvert, toCase } = parseRequestUrl(req.url);
    const errors = validateRequest(textToConvert, toCase);

    if (errors.length > 0) {
      res.statusCode = 400;
      res.statusMessage = 'Bad Request';
      res.end(JSON.stringify({ errors }));
    }

    if (errors.length === 0) {
      const { convertToCase } = require('./convertToCase/convertToCase');
      const { originalCase, convertedText } = convertToCase(
        textToConvert,
        toCase,
      );

      res.statusCode = 200;
      res.statusMessage = 'OK';

      res.end(
        JSON.stringify({
          originalCase,
          targetCase: toCase,
          originalText: textToConvert,
          convertedText: convertedText,
        }),
      );
    }
  });
}

module.exports = { createServer };
