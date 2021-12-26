import { darken } from 'polished';
export var scrollbarStyles = function (theme) { return ({
    "*::-webkit-scrollbar": { width: "8px", height: "8px" },
    "*::-webkit-scrollbar-track": {
        boxShadow: "inset 0 0 3px grey",
        borderRadius: "5px"
    },
    "*::-webkit-scrollbar-thumb": { background: theme.colors.primary, borderRadius: "5px" },
    "*::-webkit-scrollbar-thumb:hover": { background: darken(0.1, theme.colors.primary) }
}); };
//# sourceMappingURL=scrollbar.styles.js.map