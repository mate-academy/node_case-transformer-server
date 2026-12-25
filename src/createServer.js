// Write code here
// Also, you can create additional files in the src folder
// and import (require) them here
const http = require('http');
const { convertToCase } = require('./convertToCase');

function createServer() {
  const server = http.createServer((req, res) => {
    const errors = [];
    const [path, query] = req.url.split('?');
    const params = new URLSearchParams(query);
    const value = params.get('toCase');
    const startText = path.slice(1);

    res.setHeader('Content-Type', 'application/json');

    if (!startText) {
      errors.push({
        message:
          // eslint-disable-next-line max-len
          'Text to convert is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    }

    if (!value) {
      errors.push({
        message:
          // eslint-disable-next-line max-len
          '"toCase" query param is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    } else if (
      !['CAMEL', 'PASCAL', 'SNAKE', 'KEBAB', 'UPPER'].includes(value)
    ) {
      errors.push({
        message:
          // eslint-disable-next-line max-len
          'This case is not supported. Available cases: SNAKE, KEBAB, CAMEL, PASCAL, UPPER.',
      });
    }

    if (errors.length > 0) {
      res.statusCode = 400;
      res.statusMessage = 'Bad request';
      res.end(JSON.stringify({ errors }));

      return;
    }

    const { originalCase, convertedText } = convertToCase(startText, value);

    res.statusCode = 200;

    res.end(
      JSON.stringify({
        originalCase: originalCase,
        targetCase: value,
        originalText: startText,
        convertedText: convertedText,
      }),
    );
  });

  return server;
}

module.exports = {
  createServer,
};
