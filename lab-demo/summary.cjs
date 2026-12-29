const canBorrow = require('./can-borrow.cjs');
module.exports = n => canBorrow(n) ? '可借' : '已满';
