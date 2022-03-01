import PropTypes from 'prop-types';
import { ConsusRender } from "../../types";
export interface TagListProps {
    items: any[];
    render?: ConsusRender;
    className?: string;
    onChange?: (item: any) => void;
    selected?: any;
}
export declare const TagList: {
    ({ items, render, onChange, selected, className }: TagListProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        items: PropTypes.Validator<any[]>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
    };
};
