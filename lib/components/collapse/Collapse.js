import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Collapse as ReactCollapse } from 'react-collapse';
import { useState } from 'react';
import { StrUtils } from "@consus/js-utils";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { Subtitle } from '../typographic/subtitle/Subtitle';
const styles = (theme) => ({});
export const Collapse = ({ title: Title, children, initialOpen = true, className = "" }) => {
    const [isOpened, setOpened] = useState(initialOpen);
    return (_jsxs("div", Object.assign({ css: styles, className: className }, { children: [_jsx(ButtonWrapper, Object.assign({ className: `collapse-title ${isOpened ? 'opened' : 'closed'}`, onClick: () => setOpened(!isOpened) }, { children: StrUtils.isString(Title) ? _jsx(Subtitle, { children: Title }, void 0) : _jsx(Title, {}, void 0) }), void 0), _jsx(ReactCollapse, Object.assign({ isOpened: isOpened }, { children: children }), void 0)] }), void 0));
};
Collapse.propTypes = {
    title: PropTypes.node.isRequired,
    initialOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Collapse.js.map