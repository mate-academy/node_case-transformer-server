/* eslint-disable max-len */
const http = require('http');
const { convertToCase } = require('./convertToCase');

function createServer(PORT) {
  return http.createServer((req, res) => {
    req.on('error', (e) => {
      // eslint-disable-next-line no-console
      console.log(`problem with request: ${e.message}`);
    });

    const normalizedURL = new URL(req.url, `http://localhost`);

    const textToConvert = normalizedURL.pathname.slice(1);
    const caseName = normalizedURL.searchParams.get('toCase');

    const errors = [];

    if (!textToConvert) {
      errors.push({
        message:
          'Text to convert is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    }

    if (!caseName) {
      errors.push({
        message:
          '"toCase" query param is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    } else if (
      !['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'].includes(caseName)
    ) {
      errors.push({
        message:
          'This case is not supported. Available cases: SNAKE, KEBAB, CAMEL, PASCAL, UPPER.',
      });
    }

    res.setHeader('Content-Type', 'application/json');

    if (errors.length > 0) {
      res.writeHead(400, 'Bad request');
      res.end(JSON.stringify({ errors }));

      return;
    }

    const result = convertToCase(textToConvert, caseName);

    const response = {
      originalCase: result.originalCase,
      targetCase: caseName,
      originalText: textToConvert,
      convertedText: result.convertedText,
    };

    res.writeHead(200, 'OK');
    res.end(JSON.stringify(response));
  });
}

module.exports = {
  createServer,
};
