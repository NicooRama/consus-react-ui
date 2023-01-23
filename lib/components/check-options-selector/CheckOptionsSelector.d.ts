import PropTypes from 'prop-types';
import { ConsusRender } from "../../types";
export interface CheckOptionsSelectorProps {
    options: any[];
    selecteds?: any[];
    render?: ConsusRender;
    comparator?: (option: any) => ((selected: any) => boolean);
    onChange: (selecteds: any[]) => void;
    className?: string;
    children?: any;
    [props: string]: any;
}
export declare const CheckOptionsSelector: {
    ({ options, selecteds, comparator, render, onChange, className, children, ...props }: CheckOptionsSelectorProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        onChange: PropTypes.Validator<(...args: any[]) => any>;
        options: PropTypes.Validator<any[]>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        selecteds: PropTypes.Requireable<any[]>;
    };
};
