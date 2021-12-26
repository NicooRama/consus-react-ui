"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrollbarStyles = void 0;
var polished_1 = require("polished");
var scrollbarStyles = function (theme) { return ({
    "*::-webkit-scrollbar": { width: "8px", height: "8px" },
    "*::-webkit-scrollbar-track": {
        boxShadow: "inset 0 0 3px grey",
        borderRadius: "5px"
    },
    "*::-webkit-scrollbar-thumb": { background: theme.colors.primary, borderRadius: "5px" },
    "*::-webkit-scrollbar-thumb:hover": { background: (0, polished_1.darken)(0.1, theme.colors.primary) }
}); };
exports.scrollbarStyles = scrollbarStyles;
//# sourceMappingURL=scrollbar.styles.js.map