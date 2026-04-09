"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var pricing_1 = require("./pricing");
var pricing_2 = require("./pricing");
var totalPrice = 5000;
function calculatePrice(totalPrice) {
    var discount = (0, pricing_1.calculateDiscount)(totalPrice, 20);
    var final = totalPrice - discount + pricing_2.taxRate;
    console.log(final);
}
calculatePrice(5000);
