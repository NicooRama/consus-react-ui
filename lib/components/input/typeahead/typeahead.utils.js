"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.allowNew = exports.parseTypeaheadNewItems = void 0;
var parseTypeaheadNewItems = function (items) { return items.map(function (item) {
    if (item._id)
        return item;
    return { name: item.name };
}); };
exports.parseTypeaheadNewItems = parseTypeaheadNewItems;
var allowNew = function (values, comparatorKey) { return function (_, props) {
    var newItem = props.text;
    var options = __spreadArray(__spreadArray([], props.options, true), values, true);
    if (!comparatorKey)
        return options.every(function (item) { return item !== newItem; });
    return options.every(function (item) { return item[comparatorKey] !== newItem; });
}; };
exports.allowNew = allowNew;
