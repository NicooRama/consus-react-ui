var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Popover } from "./Popover";
import { useState } from "react";
import { Body } from '../typographic/body/Body';
import { Button } from "../button/Button";
import { LoaderWrapper } from "../loader-wrapper/LoaderWrapper";
import { SubstractButton } from "../icon-button/SubstractButton";
const styles = (theme) => ({
    display: 'grid',
    gridGap: theme.spacing.xs,
    '.buttons-panel': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridGap: theme.spacing.xs,
        button: {
            width: '100%',
            color: 'white',
        }
    }
});
export const ConfirmationPopoverButton = (_a) => {
    var { header = 'Confirmación', message, initialIsOpen = false, className = "", onAccept, onCancel = () => { }, positions = ['top', 'bottom', 'left', 'right'] } = _a, props = __rest(_a, ["header", "message", "initialIsOpen", "className", "onAccept", "onCancel", "positions"]);
    const [isOpen, setIsOpen] = useState(initialIsOpen);
    const [isAccepting, setIsAccepting] = useState(false);
    const [isCanceling, setIsCanceling] = useState(false);
    const closeModal = () => setIsOpen(false);
    const handleAccept = () => __awaiter(void 0, void 0, void 0, function* () {
        setIsAccepting(true);
        yield onAccept();
        setIsAccepting(false);
        closeModal();
    });
    const handleCancel = () => __awaiter(void 0, void 0, void 0, function* () {
        setIsCanceling(true);
        yield onCancel();
        closeModal();
        setIsCanceling(false);
    });
    const popoverContent = (_jsxs("div", Object.assign({ className: className, css: styles }, { children: [_jsx(Body, { children: message }, void 0), _jsxs("div", Object.assign({ className: 'buttons-panel' }, { children: [_jsx(LoaderWrapper, Object.assign({ loading: isAccepting, size: 28, center: true }, { children: _jsx(Button, Object.assign({ color: 'success', onClick: handleAccept }, { children: "S\u00ED" }), void 0) }), void 0), _jsx(LoaderWrapper, Object.assign({ loading: isCanceling, size: 28, center: true }, { children: _jsx(Button, Object.assign({ color: 'error', onClick: handleCancel }, { children: "No" }), void 0) }), void 0)] }), void 0)] }), void 0));
    return (_jsx(Popover, Object.assign({ isOpen: isOpen, header: header, content: popoverContent, positions: positions }, props, { children: _jsx("div", Object.assign({ className: className }, { children: _jsx(SubstractButton, { onClick: () => setIsOpen(!isOpen), circle: true, mini: true }, void 0) }), void 0) }), void 0));
};
ConfirmationPopoverButton.propTypes = {
    className: PropTypes.string,
    onAccept: PropTypes.func.isRequired,
    onCancel: PropTypes.func,
    message: PropTypes.string.isRequired,
    header: PropTypes.node.isRequired,
    initialOpen: PropTypes.bool,
};
//# sourceMappingURL=ConfirmationPopoverButton.js.map