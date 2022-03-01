import PropTypes from 'prop-types';
export interface ListPaginationBarProps {
    items: any[];
    onPageChange: (items: any, pageNumber?: number) => void;
    initialPage?: number;
    pageSize?: number;
    className?: string;
    hideNavigators?: boolean;
    [props: string]: any;
}
export declare const ListPaginationBar: {
    ({ items, pageSize, initialPage, onPageChange, className, hideNavigators, ...props }: ListPaginationBarProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
