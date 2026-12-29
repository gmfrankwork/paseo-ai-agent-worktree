const { limit } = require('./policy.cjs');
module.exports = n => n < limit;
