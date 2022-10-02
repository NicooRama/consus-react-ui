"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RichInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var draft_js_1 = require("draft-js");
var react_1 = require("react");
require("draft-js/dist/Draft.css");
var RichInputControls_1 = require("./components/RichInputControls");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_2 = require("@emotion/react");
var draft_convert_1 = require("draft-convert");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  background: #fff;\n  border: ", ";\n  border-radius: ", "px;\n  font-size: ", "px;\n  padding: ", "px;\n"], ["\n  background: #fff;\n  border: ", ";\n  border-radius: ", "px;\n  font-size: ", "px;\n  padding: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var EditorContainer = styled_1.default.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  border-top: ", ";\n  cursor: text;\n  font-size: ", "px;\n  margin-top: ", "px;\n  .public-DraftEditorPlaceholder-root,\n  .public-DraftEditor-content {\n    padding-top: ", "px;\n    overflow-wrap: anywhere !important;\n  }\n\n  .public-DraftEditor-content {\n    min-height: 100px;\n  }\n\n  ", "\n  .RichEditor-blockquote {\n    border-left: 5px solid #eee;\n    color: #666;\n    font-family: 'Hoefler Text', 'Georgia', serif;\n    font-style: italic;\n    margin: 16px 0;\n    padding: 10px 20px;\n  }\n\n  .public-DraftStyleDefault-pre {\n    background-color: rgba(0, 0, 0, 0.05);\n    font-family: 'Inconsolata', 'Menlo', 'Consolas', monospace;\n    font-size: 16px;\n    padding: 20px;\n  }\n"], ["\n  border-top: ", ";\n  cursor: text;\n  font-size: ", "px;\n  margin-top: ", "px;\n  .public-DraftEditorPlaceholder-root,\n  .public-DraftEditor-content {\n    padding-top: ", "px;\n    overflow-wrap: anywhere !important;\n  }\n\n  .public-DraftEditor-content {\n    min-height: 100px;\n  }\n\n  ", "\n  .RichEditor-blockquote {\n    border-left: 5px solid #eee;\n    color: #666;\n    font-family: 'Hoefler Text', 'Georgia', serif;\n    font-style: italic;\n    margin: 16px 0;\n    padding: 10px 20px;\n  }\n\n  .public-DraftStyleDefault-pre {\n    background-color: rgba(0, 0, 0, 0.05);\n    font-family: 'Inconsolata', 'Menlo', 'Consolas', monospace;\n    font-size: 16px;\n    padding: 20px;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var hidePlaceholder = _a.hidePlaceholder;
    return hidePlaceholder && (0, react_2.css)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n            .public-DraftEditorPlaceholder-root {\n              display: none;\n            }\n          "], ["\n            .public-DraftEditorPlaceholder-root {\n              display: none;\n            }\n          "])));
});
var styleMap = {
    CODE: {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        fontFamily: '"Inconsolata", "Menlo", "Consolas", monospace',
        fontSize: 16,
        padding: 2,
    },
};
function getBlockStyle(block) {
    switch (block.getType()) {
        case 'blockquote':
            return 'RichEditor-blockquote';
        default:
            return null;
    }
}
var RichInput = function (_a) {
    var onChange = _a.onChange, _b = _a.containerClassName, containerClassName = _b === void 0 ? '' : _b, initialValue = _a.initialValue, props = __rest(_a, ["onChange", "containerClassName", "initialValue"]);
    var theme = (0, react_2.useTheme)();
    var editorRef = (0, react_1.useRef)(null);
    var _c = (0, react_1.useState)(initialValue ? draft_js_1.EditorState.createWithContent((0, draft_convert_1.convertFromHTML)(initialValue)) : draft_js_1.EditorState.createEmpty()), editorState = _c[0], setEditorState = _c[1];
    var handleChange = function (editorState) {
        setEditorState(editorState);
        onChange((0, draft_convert_1.convertToHTML)(editorState.getCurrentContent()));
    };
    var handleKeyCommand = function (command, editorState) {
        var newEditorState = draft_js_1.RichUtils.handleKeyCommand(editorState, command);
        if (newEditorState) {
            handleChange(newEditorState);
            return true;
        }
        return false;
    };
    var mapKeyToEditorCommand = function (e) {
        if (e.keyCode === 9) {
            var newEditorState = draft_js_1.RichUtils.onTab(e, editorState, 4);
            if (newEditorState !== editorState) {
                handleChange(newEditorState);
            }
            return;
        }
        return (0, draft_js_1.getDefaultKeyBinding)(e);
    };
    var toggleBlockType = function (blockType) {
        handleChange(draft_js_1.RichUtils.toggleBlockType(editorState, blockType));
    };
    var toggleInlineStyle = function (inlineStyle) {
        handleChange(draft_js_1.RichUtils.toggleInlineStyle(editorState, inlineStyle));
    };
    var hidePlaceholder = false;
    var contentState = editorState.getCurrentContent();
    if (!contentState.hasText()) {
        if (contentState.getBlockMap().first().getType() !== 'unstyled') {
            hidePlaceholder = true;
        }
    }
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ className: containerClassName, theme: theme }, { children: [(0, jsx_runtime_1.jsx)(RichInputControls_1.RichInputControls, { editorState: editorState, onToggleBlockType: toggleBlockType, onToggleInlineStyle: toggleInlineStyle }, void 0), (0, jsx_runtime_1.jsx)(EditorContainer, __assign({ theme: theme, hidePlaceholder: hidePlaceholder, onClick: function () { return (editorRef === null || editorRef === void 0 ? void 0 : editorRef.current).focus(); } }, { children: (0, jsx_runtime_1.jsx)(draft_js_1.Editor, __assign({ blockStyleFn: getBlockStyle, customStyleMap: styleMap, editorState: editorState, handleKeyCommand: handleKeyCommand, keyBindingFn: mapKeyToEditorCommand, onChange: handleChange, ref: editorRef, spellCheck: true }, props), void 0) }), void 0)] }), void 0));
};
exports.RichInput = RichInput;
var templateObject_1, templateObject_2, templateObject_3;
