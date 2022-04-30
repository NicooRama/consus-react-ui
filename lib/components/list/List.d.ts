import PropTypes from 'prop-types';
import { ConsusRender, SpacingType, MeasureEnum } from "../../types";
import { ListPaginationBarProps } from "../pagination/ListPaginationBar";
export interface ListProps {
    items: any[];
    activeItem?: any;
    onClick?: (item: any) => void;
    render?: ConsusRender;
    emptyMessage?: string | (() => string);
    className?: string;
    itemSpacing?: SpacingType;
    paginated?: boolean;
    loading?: boolean;
    paginationProps?: Partial<ListPaginationBarProps>;
    [props: string]: any;
}
export declare const List: {
    ({ items, activeItem, onClick, render, itemSpacing, emptyMessage, loading, paginated, className, paginationProps, ...props, }: ListProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        items: PropTypes.Validator<any[]>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
        activeItem: PropTypes.Requireable<any>;
        render: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        emptyMessage: PropTypes.Requireable<string | ((...args: any[]) => any)>;
        itemSpacing: PropTypes.Requireable<MeasureEnum>;
        className: PropTypes.Requireable<string>;
        loading: PropTypes.Requireable<boolean>;
        paginated: PropTypes.Requireable<boolean>;
        paginationProps: PropTypes.Requireable<object>;
    };
};
