"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ExpenseModule_js_1 = require("./ExpenseModule.js");
var users = [];
var e1 = new ExpenseModule_js_1.BasicExpense(1, 5000, "market", ["13-03-1026", "purchased things"]);
var e2 = new ExpenseModule_js_1.BusinessExpense(2, 58000, "materials", ["25-01-2026", "made a huge purchase on materials"], 7000);
users.push(e1);
users.push(e2);
function calculateTotalExpenses(expenses) {
    var total = 0;
    for (var i = 0; i < users.length; i++) {
        total += users[i].amount;
    }
    return total;
}
for (var i = 0; i < users.length; i++) {
    console.log("id:" + users[i].id);
    console.log("amount:" + users[i].amount);
    console.log("category:" + users[i].category);
    console.log("date:", users[i].transaction[0]);
    console.log("date:", users[i].transaction[1]);
}
console.log("Total amount:" + calculateTotalExpenses(users));
