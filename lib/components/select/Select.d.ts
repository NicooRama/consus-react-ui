import PropTypes from 'prop-types';
import { ConsusRender } from "../../types";
export interface SelectProps {
    className?: string;
    pretext?: string;
    items: any[];
    selected: any;
    placeholder?: string;
    onChange: (item: any) => any;
    onClick: (showOptions: boolean) => any;
    render?: ConsusRender;
    id?: string;
    [props: string]: any;
}
export declare const Select: {
    ({ className, pretext, items, selected, placeholder, onChange, onClick, render, id, ...props }: SelectProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        pretext: PropTypes.Requireable<string>;
        placeholder: PropTypes.Requireable<string>;
        items: PropTypes.Requireable<any[]>;
        selected: PropTypes.Requireable<any>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        id: PropTypes.Requireable<string>;
    };
    defaultProps: {
        className: string;
        placeholder: string;
        selected: null;
        onChange: () => void;
        onClick: () => void;
        items: never[];
        render: null;
    };
};
