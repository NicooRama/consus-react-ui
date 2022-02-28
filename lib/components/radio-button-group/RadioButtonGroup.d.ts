import PropTypes from 'prop-types';
import { ConsusRender } from "../../types";
export interface RadioButtonGroupProps {
    options: any[];
    render?: ConsusRender;
    selected?: any;
    className?: string;
    onCheck: (option: any) => void;
}
export declare const RadioButtonGroup: {
    ({ options, render, onCheck, selected, className }: RadioButtonGroupProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        options: PropTypes.Validator<any[]>;
        onCheck: PropTypes.Validator<(...args: any[]) => any>;
        selected: PropTypes.Requireable<any>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        className: PropTypes.Requireable<string>;
    };
};
