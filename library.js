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
exports.ResourceMeta = exports.DigitalResearchPaper = exports.LibraryItem = void 0;
exports.countAvailableItems = countAvailableItems;
var LibraryItem = /** @class */ (function () {
    function LibraryItem(resourceId, title, isAvailable) {
        this.resourceId = resourceId;
        this.title = title;
        this.isAvailable = isAvailable;
    }
    LibraryItem.prototype.getDetails = function () {
        console.log("ID:" + this.resourceId);
        console.log("Title:" + this.title);
        console.log("Available:" + this.isAvailable);
    };
    return LibraryItem;
}());
exports.LibraryItem = LibraryItem;
var DigitalResearchPaper = /** @class */ (function (_super) {
    __extends(DigitalResearchPaper, _super);
    function DigitalResearchPaper(resourceId, title, isAvailable, downloadLink) {
        var _this = _super.call(this, resourceId, title, isAvailable) || this;
        _this.downloadLink = downloadLink;
        return _this;
    }
    DigitalResearchPaper.prototype.getDetails = function () {
        _super.prototype.getDetails.call(this);
        console.log("Download Link:" + this.downloadLink);
    };
    return DigitalResearchPaper;
}(LibraryItem));
exports.DigitalResearchPaper = DigitalResearchPaper;
exports.ResourceMeta = ["dfgw", 42];
function countAvailableItems(arr_1) {
    var _a;
    var total = 0;
    for (var i = 0; i < arr_1.length; i++) {
        if ((_a = arr_1[i]) === null || _a === void 0 ? void 0 : _a.isAvailable) {
            total++;
        }
    }
    console.log("Total available items: " + total);
    return total;
}
