"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taxRate = void 0;
exports.calculateDiscount = calculateDiscount;
function calculateDiscount(price, percentage) {
    return price * percentage / 100;
}
exports.taxRate = 500;
