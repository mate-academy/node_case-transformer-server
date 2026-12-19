// Write code here
// Also, you can create additional files in the src folder
// and import (require) them here
import { convertToCase } from './convertToCase/convertToCase';
import { detectCase } from './convertToCase/detectCase';

const http = require('http');
const PORT = process.env.PORT || 3000;

const createServer = http.createServer((req, res) => {
  const data = req.url.split('?');
  const textToConvert = data[0];
  const params = new URLSearchParams(data[1]);
  const toCase = params.get('toCase');
  const errorMessages = [];
  const allowedCases = ['SNAKE' | 'KEBAB' | 'CAMEL' | 'PASCAL' | 'UPPER'];

  if (!textToConvert) {
    errorMessages.push({
      message: `Text to convert is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>`,
    });
  }

  if (!toCase) {
    errorMessages.push({
      message: `toCase" query param is required. Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>`,
    });
  }

  if (!allowedCases.includes(toCase)) {
    errorMessages.push({
      message:
        'This case is not supported. Available cases: SNAKE, KEBAB, CAMEL, PASCAL, UPPER',
    });
  }

  if (errorMessages.length > 0) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'json');
    res.write({ errors: errorMessages });
    res.end('Done');
  }

  const { convertedText } = convertToCase(textToConvert, toCase);
  const originalCase = detectCase(textToConvert);

  res.setHeader('Content-Type', 'json');
  res.statusCode = 200;

  res.write({
    originalCase: originalCase,
    targetCase: toCase,
    originalText: textToConvert,
    convertedText: convertedText,
  });
  res.end('Done');
});

createServer.listen(PORT, () => {});

module.exports = { createServer };
