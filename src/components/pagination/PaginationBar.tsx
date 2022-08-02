import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import ReactPaginate from "react-paginate";
import {paginationConfig} from "./pagination.config";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme): any => {
    const border = `1px solid ${theme.colors.border}`;


    return {
        '.pagination': {
            padding: 0,
            display: 'flex',
            flexWrap: 'wrap',
            listStyleType: 'none',
            gap: theme.spacing.xs,
            margin: 0,

            a: {
                display: 'block',
                border,
                borderRadius: theme.borderRadius,
                padding: theme.spacing.xs,
                minWidth: 30,
                textAlign: 'center',
                cursor: 'pointer',
                textDecoration: 'none',
                color: theme.colors.text,
                outline: 'none',

                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                KhtmlUserSelect: "none",
                MozUserSelect: "none",
                msUserSelect: "none",

                '&:hover': {
                    backgroundColor: theme.colors.primary.darken,
                    borderRadius: theme.borderRadius,
                },
            },

            li: {
                '&.active': {
                    backgroundColor: theme.colors.primary.normal,
                    borderRadius: theme.borderRadius,
                    a: {
                        color: theme.colors.textButton,
                    }
                },
                '&.selected': {
                    backgroundColor: theme.colors.primary.normal,
                    borderRadius: theme.borderRadius,
                    a: {
                        color: theme.colors.textButton,
                    }
                },
                '&:hover': {
                    a: {
                        color: theme.colors.textButton,
                    }
                }
            },

            '.previous': {
                a: {
                    borderRadius: theme.borderRadius,
                }
            },

            '.next': {
                a: {
                    borderRadius: theme.borderRadius,
                }
            }
        }
    }
};

export interface PaginationBarProps {
    pageSize?: number,
    pageNumber?: number,
    pageCount: number,
    hideOnSinglePage?: boolean,
    onChange: ({selected}: {selected: number}) => void,
    className?: string,
    containerClassName?: string,
    subContainerClassName?: string,
    [props: string]: any
}

export const PaginationBar = ({
                                  pageSize = 5,
                                  pageNumber = 0,
                                  pageCount,
                                  hideOnSinglePage = true,
                                  onChange,
                                  className = "react-paginate",
                                  containerClassName = 'pagination',
                                  subContainerClassName = 'pages pagination',
                                  ...props
                              }: PaginationBarProps) => {
    return (
        (pageCount >= 1 || !hideOnSinglePage) ?
            <div css={styles} className={className}>
                <ReactPaginate
                    {...paginationConfig}
                    containerClassName={containerClassName}
                    // subContainerClassName={subContainerClassName}
                    previousClassName={"previous"}
                    nextClassName={"next"}
                    forcePage={pageNumber}
                    pageCount={pageCount}
                    onPageChange={onChange}
                    pageRangeDisplayed={pageSize}
                    {...props}
                />
            </div> : <div/>
    )
};

PaginationBar.propTypes = {
    onChange: PropTypes.func.isRequired,
    className: PropTypes.string,
    pageSize: PropTypes.number,
    pageNumber: PropTypes.number,
    pageCount: PropTypes.number.isRequired,
    hideOnSinglePage: PropTypes.bool,
    containerClassName: PropTypes.string,
};
