import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { normalizeDisplay } from "@consus/js-utils";
import { Button } from "../button/Button";
const styles = (minWidth) => (theme) => ({
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`,
    gridGap: theme.spacing.xxs,
    button: {
        marginRight: 0,
        marginBottom: 0,
    },
});
export const ButtonTabs = ({ minWidth = 140, items, selected, render, className = "", onClick, }) => {
    render = normalizeDisplay(render);
    const isActive = (item) => item === selected;
    return (_jsx("div", Object.assign({ css: styles(minWidth), className: className }, { children: items.map((item, key) => _jsx(Button, Object.assign({ onClick: () => onClick(item), active: isActive(item) }, { children: render(item) }), key)) }), void 0));
};
ButtonTabs.propTypes = {
    className: PropTypes.string,
    minWidth: PropTypes.number,
    items: PropTypes.array.isRequired,
    selected: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};
//# sourceMappingURL=ButtonTabs.js.map