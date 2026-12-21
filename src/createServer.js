const http = require('node:http');
const { convertToCase } = require('./convertToCase/convertToCase');

function createServer() {
  return http.createServer((request, response) => {
    const errors = [];
    const urlString = request.url || '';
    const host = request.headers.host || 'localhost';
    const url = new URL(urlString, `http://${host}`);
    const originalText = url.pathname.replace(/^\/+/, '');
    const toCase = url.searchParams.get('toCase');

    if (!originalText) {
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
    }

    const CASES = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];

    if (toCase && !CASES.includes(toCase)) {
      errors.push({
        message:
          // eslint-disable-next-line max-len
          'This case is not supported. Available cases: SNAKE, KEBAB, CAMEL, PASCAL, UPPER.',
      });
    }

    response.setHeader('Content-Type', 'application/json');

    if (errors.length > 0) {
      response.statusCode = 400;
      response.statusMessage = 'Bad request';

      response.end(JSON.stringify({ errors }));

      return;
    }

    const result = convertToCase(originalText, toCase);

    response.statusCode = 200;
    response.statusMessage = 'OK';

    response.end(
      JSON.stringify({
        originalCase: result.originalCase,
        targetCase: toCase,
        originalText: originalText,
        convertedText: result.convertedText,
      }),
    );
  });
}

module.exports = { createServer };
