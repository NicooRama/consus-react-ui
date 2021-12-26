import PropTypes from 'prop-types';
import { Collapse as ReactCollapse } from 'react-collapse';
import { useState } from 'react';
import { StrUtils } from "@consus/js-utils";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { Subtitle } from '../typographic/subtitle/Subtitle';
var styles = function (theme) { return ({}); };
export var Collapse = function (_a) {
    var Title = _a.title, children = _a.children, _b = _a.initialOpen, initialOpen = _b === void 0 ? true : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    var _d = useState(initialOpen), isOpened = _d[0], setOpened = _d[1];
    return (React.createElement("div", { css: styles, className: className },
        React.createElement(ButtonWrapper, { className: "collapse-title ".concat(isOpened ? 'opened' : 'closed'), onClick: function () { return setOpened(!isOpened); } }, StrUtils.isString(Title) ? React.createElement(Subtitle, null, Title) : React.createElement(Title, null)),
        React.createElement(ReactCollapse, { isOpened: isOpened }, children)));
};
Collapse.propTypes = {
    title: PropTypes.node.isRequired,
    initialOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Collapse.js.map