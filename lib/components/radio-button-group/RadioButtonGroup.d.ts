import PropTypes from 'prop-types';
import { ConsusRender } from "../../types";
export interface RadioButtonGroupProps {
    options: any[];
    render?: ConsusRender;
    selected?: any;
    className?: string;
    comparator?: (option: any) => boolean;
    onCheck: (option: any) => void;
    [props: string]: any;
}
export declare const RadioButtonGroup: {
    ({ options, render, onCheck, selected, comparator, className, ...props }: RadioButtonGroupProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        options: PropTypes.Validator<any[]>;
        onCheck: PropTypes.Validator<(...args: any[]) => any>;
        selected: PropTypes.Requireable<any>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        className: PropTypes.Requireable<string>;
    };
};
