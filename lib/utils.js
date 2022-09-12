"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIn = void 0;
function getIn(object, keys, defaultVal) {
    keys = Array.isArray(keys) ? keys : keys.split('.');
    object = object[keys[0]];
    if (object && keys.length > 1) {
        return getIn(object, keys.slice(1), defaultVal);
    }
    return object === undefined ? defaultVal : object;
}
exports.getIn = getIn;
