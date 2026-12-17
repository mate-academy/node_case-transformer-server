const http = require('http');
const { convertToCase } = require('./convertToCase');
const { validateRequest } = require('./validateRequest');

function sendJson(res, statusCode, statusMessage, data) {
  res.statusCode = statusCode;
  res.statusMessage = statusMessage;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function createServer() {
  return http.createServer((req, res) => {
    const [pathname, queryString] = req.url.split('?');
    const text = pathname.slice(1);
    const toCase = new URLSearchParams(queryString).get('toCase');

    const errors = validateRequest(text, toCase);

    if (errors.length) {
      sendJson(res, 400, 'Bad request', { errors });

      return;
    }

    const { originalCase, convertedText } = convertToCase(text, toCase);

    sendJson(res, 200, 'OK', {
      originalCase,
      targetCase: toCase,
      originalText: text,
      convertedText,
    });
  });
}

module.exports = {
  createServer,
};
