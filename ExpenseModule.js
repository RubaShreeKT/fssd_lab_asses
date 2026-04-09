"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessExpense = exports.BasicExpense = void 0;
var BasicExpense = /** @class */ (function () {
    function BasicExpense(id, amount, category, transaction) {
        this.id = id;
        this.amount = amount;
        this.category = category;
        this.transaction = transaction;
    }
    BasicExpense.prototype.getSummary = function () {
        return "id:".concat(this.id, " amount:").concat(this.amount, " category:").concat(this.category, " transaction:").concat(this.transaction);
    };
    return BasicExpense;
}());
exports.BasicExpense = BasicExpense;
var BusinessExpense = /** @class */ (function (_super) {
    __extends(BusinessExpense, _super);
    function BusinessExpense(id, amount, category, transaction, gst) {
        var _this = _super.call(this, id, amount, category, transaction) || this;
        _this.gst = gst;
        return _this;
    }
    BusinessExpense.prototype.getSummary = function () {
        _super.prototype.getSummary.call(this);
        return "gst:".concat(this.gst);
    };
    return BusinessExpense;
}(BasicExpense));
exports.BusinessExpense = BusinessExpense;
