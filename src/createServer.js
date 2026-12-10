const http = require('http');
const { convertToCase } = require('./convertToCase');

const SUPPORTED_CASES = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];
const CORRECT_REQUEST = '"/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>"';

const ERRORS = {
  noText: `Text to convert is required. Correct request is: ${CORRECT_REQUEST}.`,
  noCase: `"toCase" query param is required. Correct request is: ${CORRECT_REQUEST}.`,
  badCase: `This case is not supported. Available cases: ${SUPPORTED_CASES.join(', ')}.`,
};

function createServer() {
  return http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const [pathPart, queryString] = req.url.split('?');
    const originalText = pathPart.slice(1);
    const params = new URLSearchParams(queryString);
    const targetCase = params.get('toCase');

    const errors = [];

    if (!originalText) {
      errors.push({ message: ERRORS.noText });
    }

    if (!targetCase) {
      errors.push({ message: ERRORS.noCase });
    } else if (!SUPPORTED_CASES.includes(targetCase)) {
      errors.push({ message: ERRORS.badCase });
    }

    if (errors.length > 0) {
      res.statusCode = 400;
      res.statusMessage = 'Bad request';
      res.end(JSON.stringify({ errors }));

      return;
    }

    const { originalCase, convertedText } = convertToCase(
      originalText,
      targetCase,
    );

    res.statusCode = 200;
    res.statusMessage = 'OK';

    res.end(
      JSON.stringify({
        originalCase,
        targetCase,
        originalText,
        convertedText,
      }),
    );
  });
}

module.exports = {
  createServer,
};
