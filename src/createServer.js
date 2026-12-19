// Write code here
// Also, you can create additional files in the src folder
// and import (require) them here
const { convertToCase } = require('./convertToCase/convertToCase');
const { detectCase } = require('./convertToCase/detectCase');

const http = require('http');

const createServer = () => {
  return http.createServer((req, res) => {
    const data = req.url.split('?');
    const textToConvert = data[0].slice(1);
    const params = new URLSearchParams(data[1]);
    const toCase = params.get('toCase');
    const errorMessages = [];
    const allowedCases = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];

    if (!textToConvert) {
      errorMessages.push({
        message:
          'Text to convert is required. Correct request is: ' +
          '"/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    }

    if (!toCase) {
      errorMessages.push({
        message:
          '"toCase" query param is required. Correct request is: ' +
          '"/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".',
      });
    }

    if (toCase && !allowedCases.includes(toCase)) {
      errorMessages.push({
        message:
          'This case is not supported. Available cases: ' +
          'SNAKE, KEBAB, CAMEL, PASCAL, UPPER.',
      });
    }

    if (errorMessages.length > 0) {
      res.statusCode = 400;
      res.statusMessage = 'Bad request';
      res.setHeader('Content-Type', 'application/json');

      return res.end(JSON.stringify({ errors: errorMessages }));
    }

    const { convertedText } = convertToCase(textToConvert, toCase);
    const originalCase = detectCase(textToConvert);

    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;

    return res.end(
      JSON.stringify({
        originalCase: originalCase,
        targetCase: toCase,
        originalText: textToConvert,
        convertedText: convertedText,
      }),
    );
  });
};

module.exports = { createServer };
