import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Checkbox } from "../checkbox/Checkbox";
import { useEffect, useState } from "react";
import { normalizeDisplay } from "@consus/js-utils";
const styles = (theme) => ({
    '.checkbox': {
        color: 'black',
        marginRight: 8,
        marginBottom: 8,
        render: 'inline-flex',
        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: '12px 16px 12px 10px',
        backgroundColor: 'white',
    }
});
export const CheckOptionsSelector = ({ options, selecteds = [], render, onChange, className = "" }) => {
    const [innerSelecteds, setInnerSelecteds] = useState(selecteds);
    useEffect(() => {
        setInnerSelecteds(selecteds);
    }, [JSON.stringify(selecteds)]);
    const handleChange = (selected, i) => {
        const updatedSelecteds = [...innerSelecteds];
        const option = options[i];
        if (selected) {
            updatedSelecteds.push(option);
        }
        else {
            updatedSelecteds.splice(updatedSelecteds.findIndex(u => u === option), 1);
        }
        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };
    render = normalizeDisplay(render);
    return (_jsx("div", Object.assign({ css: styles, className: className }, { children: options.map((option, i) => (_jsx(Checkbox, Object.assign({ className: 'checkbox', checked: innerSelecteds.some(selected => selected === option), handleLabelClick: true, onChange: (selected) => handleChange(selected, i), "data-testid": `checkbox` }, { children: render(option) }), i))) }), void 0));
};
CheckOptionsSelector.propTypes = {
    className: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    options: PropTypes.array.isRequired,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    selecteds: PropTypes.array,
};
//# sourceMappingURL=CheckOptionsSelector.js.map