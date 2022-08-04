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
                padding: theme.spacing.xs,
                minWidth: 18,
                textAlign: 'center',
                cursor: 'pointer',
                textDecoration: 'none',
                color: theme.colors.primary.normal,
                outline: 'none',
                fontWeight: theme.font.weight.semiBold,

                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                KhtmlUserSelect: "none",
                MozUserSelect: "none",
                msUserSelect: "none",

                '&:hover': {
                    color: theme.colors.primary.darkest,
                },
            },

            li: {
                '&.active': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.light,
                        borderRadius: 50,
                    }
                },
                '&:active': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.normal,
                        borderRadius: 50,
                    }
                },
                '&.selected': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.light,
                        borderRadius: 50,
                    }
                },
                '&:hover': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.normal,
                        borderRadius: 50,
                    }
                }
            },

            '.previous': {
                a: {
                }
            },

            '.next': {
                a: {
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
