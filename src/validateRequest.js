const SUPPORTED_CASES = ['SNAKE', 'KEBAB', 'CAMEL', 'PASCAL', 'UPPER'];
const CORRECT_REQUEST =
  'Correct request is: "/<TEXT_TO_CONVERT>?toCase=<CASE_NAME>".';

function validateRequest(text, toCase) {
  const errors = [];

  if (!text) {
    errors.push({
      message: `Text to convert is required. ${CORRECT_REQUEST}`,
    });
  }

  if (!toCase) {
    errors.push({
      message: `"toCase" query param is required. ${CORRECT_REQUEST}`,
    });
  } else if (!SUPPORTED_CASES.includes(toCase)) {
    errors.push({
      message: `This case is not supported. Available cases: ${SUPPORTED_CASES.join(', ')}.`,
    });
  }

  return errors;
}

module.exports = {
  validateRequest,
};
