"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFrame = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_1 = require("react");
var IFrame = styled_1.default.iframe(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  max-height: 100%;\n"], ["\n  max-height: 100%;\n"])));
var urlNormalizer = function (url) { return url.replace("watch?v=", "embed/"); };
var VideoFrame = function (_a) {
    var _b = _a.className, className = _b === void 0 ? '' : _b, videoUrl = _a.videoUrl, _c = _a.normalizeUrl, normalizeUrl = _c === void 0 ? true : _c;
    var iframeRef = (0, react_1.useRef)(null);
    var defaultHeight = 495;
    var _d = (0, react_1.useState)(iframeRef.current ? iframeRef.current.offsetWidth * 0.5625 : defaultHeight), videoHeight = _d[0], setVideoHeight = _d[1];
    var handleChangeVideoWidth = (0, react_1.useCallback)(function () {
        var ratio = window.innerWidth > 990
            ? 1.0
            : window.innerWidth > 522
                ? 1.2
                : window.innerWidth > 400
                    ? 1.45
                    : 1.85;
        var height = iframeRef.current
            ? iframeRef.current.offsetWidth * 0.5625
            : defaultHeight;
        return setVideoHeight(Math.floor(height * ratio));
    }, []);
    (0, react_1.useEffect)(function () {
        window.addEventListener("resize", handleChangeVideoWidth);
        var ratio = window.innerWidth > 990
            ? 1.0
            : window.innerWidth > 522
                ? 1.2
                : window.innerWidth > 400
                    ? 1.45
                    : 1.85;
        var height = iframeRef.current
            ? iframeRef.current.offsetWidth * 0.5625
            : defaultHeight;
        setVideoHeight(Math.floor(height * ratio));
        return function cleanup() {
            window.removeEventListener("resize", handleChangeVideoWidth);
        };
    }, [videoHeight, handleChangeVideoWidth]);
    return ((0, jsx_runtime_1.jsx)(IFrame, { className: "embed-responsive-item ".concat(className), src: normalizeUrl ? urlNormalizer(videoUrl) : videoUrl, ref: iframeRef, title: "video", width: "100%", height: "".concat(videoHeight, "px"), frameBorder: "0", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: true }, void 0));
};
exports.VideoFrame = VideoFrame;
var templateObject_1;
