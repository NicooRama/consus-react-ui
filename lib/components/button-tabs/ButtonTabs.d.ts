import PropTypes from 'prop-types';
export interface ButtonTabsProps {
    minWidth?: number;
    items: any[];
    selected?: any;
    render?: any;
    className?: string;
    buttonProps?: object;
    onClick: (item: any) => void;
    [props: string]: any;
}
export declare const ButtonTabs: {
    ({ minWidth, items, selected, render, className, onClick, buttonProps, ...props }: ButtonTabsProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        minWidth: PropTypes.Requireable<number>;
        items: PropTypes.Validator<any[]>;
        selected: PropTypes.Requireable<any>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
    };
};
