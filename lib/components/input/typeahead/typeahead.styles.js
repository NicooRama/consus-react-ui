"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeaheadStyles = void 0;
var typeaheadStyles = function (theme) { return ({
    ".rbt .rbt-input-main::-ms-clear": { display: "none" },
    ".rbt-menu": { marginBottom: "2px" },
    ".rbt-menu > .dropdown-item": {
        overflow: "hidden",
        textOverflow: "ellipsis"
    },
    ".rbt-menu > .dropdown-item:focus": { outline: "none" },
    ".rbt-menu-pagination-option": { textAlign: "center" },
    ".rbt-input-multi": {
        cursor: "text",
        overflow: "hidden",
        position: "relative"
    },
    ".rbt-input-multi.focus": {
        borderColor: "#80bdff",
        boxShadow: "0 0 0 0.2rem rgba(0, 123, 255, 0.25)",
        color: "#495057",
        outline: "0"
    },
    ".rbt-input-multi.form-control": { height: "auto" },
    ".rbt-input-multi.form-control[disabled]": {
        backgroundColor: "#e9ecef",
        opacity: 1
    },
    ".rbt-input-multi.is-invalid.focus": {
        borderColor: "#dc3545",
        boxShadow: "0 0 0 0.2rem rgba(220, 53, 69, 0.25)"
    },
    ".rbt-input-multi.is-valid.focus": {
        borderColor: "#28a745",
        boxShadow: "0 0 0 0.2rem rgba(40, 167, 69, 0.25)"
    },
    ".rbt-input-multi input::-moz-placeholder": { color: "#6c757d", opacity: 1 },
    ".rbt-input-multi input:-ms-input-placeholder": { color: "#6c757d" },
    ".rbt-input-multi input::-webkit-input-placeholder": { color: "#6c757d" },
    ".rbt-input-multi .rbt-input-wrapper": {
        alignItems: "flex-start",
        display: "flex",
        flexWrap: "wrap",
        marginBottom: "-4px",
        marginTop: "-1px",
        overflow: "hidden"
    },
    ".rbt-input-multi .rbt-input-main": { margin: "1px 0 4px" },
    ".rbt-close": { zIndex: 1 },
    ".rbt-close-lg": { fontSize: "24px" },
    ".rbt-token": {
        backgroundColor: "#e7f4ff",
        border: "0",
        borderRadius: "0.25rem",
        color: "#007bff",
        display: "inline-block",
        lineHeight: "1em",
        margin: "1px 3px 2px 0",
        padding: "4px 7px",
        position: "relative"
    },
    ".rbt-token-disabled": {
        backgroundColor: "rgba(0, 0, 0, 0.1)",
        color: "#495057",
        pointerEvents: "none"
    },
    ".rbt-token-removeable": { cursor: "pointer", paddingRight: "21px" },
    ".rbt-token-active": {
        backgroundColor: "#007bff",
        color: "#fff",
        outline: "none",
        textDecoration: "none"
    },
    ".rbt-token .rbt-token-remove-button": {
        bottom: "0",
        color: "inherit",
        fontSize: "inherit",
        fontWeight: "normal",
        opacity: 1,
        outline: "none",
        padding: "3px 7px",
        position: "absolute",
        right: "0",
        textShadow: "none",
        top: "-2px"
    },
    ".rbt-aux": {
        alignItems: "center",
        display: "flex",
        bottom: "0",
        justifyContent: "center",
        pointerEvents: "none",
        position: "absolute",
        right: "0",
        top: "0",
        width: "34px"
    },
    ".rbt-aux-lg": { width: "46px" },
    ".rbt-aux .rbt-close": { marginTop: "-4px", pointerEvents: "auto" },
    ".has-aux .form-control": { paddingRight: "32px" },
    ".has-aux .form-control.is-valid, .has-aux .form-control.is-invalid": {
        backgroundPosition: "right 2rem center",
        paddingRight: "64px"
    },
    ".rbt-highlight-text": {
        backgroundColor: "inherit",
        color: "inherit",
        fontWeight: "bold",
        padding: "0"
    },
    ".input-group > .rbt": { flex: 1 },
    ".input-group > .rbt .rbt-input-hint, .input-group > .rbt .rbt-aux": {
        zIndex: 5
    },
    ".input-group > .rbt:not(:first-child) .form-control": {
        borderTopLeftRadius: "0",
        borderBottomLeftRadius: "0"
    },
    ".input-group > .rbt:not(:last-child) .form-control": {
        borderTopRightRadius: "0",
        borderBottomRightRadius: "0"
    }
}); };
exports.typeaheadStyles = typeaheadStyles;
//# sourceMappingURL=typeahead.styles.js.map