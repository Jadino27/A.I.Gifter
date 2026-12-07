const perfectExpressSanitizer = require("perfect-express-sanitizer");

async function checkForInjection(input) // returns true if there is an injection, false otherwise
{
  const options = { xss: true, noSql: true, sql: true, level: 5 };
  const sanitizedInput = perfectExpressSanitizer.sanitize.prepareSanitize(
    input,
    options
  );
  return sanitizedInput !== input;
}

module.exports = { checkForInjection };
