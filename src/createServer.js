const { createServer: createHttpServer } = require('node:http');
const { convertToCase } = require('./convertToCase');

const supportedCases = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];
const requestFormat =
  'Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".';

function createServer() {
  return createHttpServer((req, res) => {
    const [path, queryString = ''] = req.url.split('?');
    const text = path.slice(1);
    const params = new URLSearchParams(queryString);
    const toCase = params.get('toCase');
    const errors = [];

    if (!text) {
      errors.push({
        message: `Text to convert is required. ${requestFormat}`,
      });
    }

    if (!toCase) {
      errors.push({
        message: `"toCase" query param is required. ${requestFormat}`,
      });
    } else if (!supportedCases.includes(toCase)) {
      errors.push({
        message: `This case is not supported. Available cases: ${supportedCases.join(', ')}.`,
      });
    }

    res.setHeader('Content-Type', 'application/json');

    if (errors.length > 0) {
      res.writeHead(400, 'Bad request');
      res.end(JSON.stringify({ errors }));

      return;
    }

    const { originalCase, convertedText } = convertToCase(text, toCase);

    res.writeHead(200, 'OK');

    res.end(
      JSON.stringify({
        originalCase,
        targetCase: toCase,
        originalText: text,
        convertedText,
      }),
    );
  });
}

module.exports = {
  createServer,
};
