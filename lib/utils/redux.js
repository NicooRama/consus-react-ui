"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.actionFail = exports.actionSuccess = void 0;
var actionSuccess = function (type) { return "".concat(type, "_SUCCESS"); };
exports.actionSuccess = actionSuccess;
var actionFail = function (type) { return "".concat(type, "_FAIL"); };
exports.actionFail = actionFail;
