import PropTypes from 'prop-types';
export interface PaginationBarProps {
    pageSize?: number;
    pageNumber?: number;
    pageCount: number;
    hideOnSinglePage?: boolean;
    onChange: ({ selected }: {
        selected: number;
    }) => void;
    className?: string;
    containerClassName?: string;
    subContainerClassName?: string;
    [props: string]: any;
}
export declare const PaginationBar: {
    ({ pageSize, pageNumber, pageCount, hideOnSinglePage, onChange, className, containerClassName, subContainerClassName, ...props }: PaginationBarProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        onChange: PropTypes.Validator<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
        pageSize: PropTypes.Requireable<number>;
        pageNumber: PropTypes.Requireable<number>;
        pageCount: PropTypes.Validator<number>;
        hideOnSinglePage: PropTypes.Requireable<boolean>;
        containerClassName: PropTypes.Requireable<string>;
    };
};
