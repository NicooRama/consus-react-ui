import PropTypes from 'prop-types';
import {ConsusTheme} from "../../../styles/theme.interface";
import {Typeahead as ReactTypeahead, AsyncTypeahead} from 'react-bootstrap-typeahead';
import {TypeaheadProps as ReactTypeaheadProps} from "react-bootstrap-typeahead/types/types";
import 'react-bootstrap-typeahead/css/Typeahead.css';

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {inputStyles} from "../input.styles";
import {SpacingType} from "../../../types";
import {optionsStyles, optionStyles} from "../../select/optionsStyles";
import {opacify} from "polished";
import {typeaheadConfig} from "./typeahead.config";
import {useEffect, useState} from 'react';
import {StrUtils, sortPrioritizingStart} from '@consus/js-utils';

const styles = (size: SpacingType) => (theme: ConsusTheme) => {
    const defaultStyles = inputStyles(size)(theme);

    const defaultOptionsStyles = optionsStyles(theme);

    const defaultOptionStyles = optionStyles(theme) as any;

    defaultOptionStyles.width = undefined;

    return {
        input: {
            ...defaultStyles,
        },

        '.rbt-input-multi': {
            ...defaultStyles,
            input: {
                height: (theme.spacing[size] * 2) - 3,
            },

            '.rbt-input-main': {
                margin: 0,
                paddingLeft: `${theme.spacing.xxs}px !important`,
            },

            '.rbt-input-hint': {
                // width: 'auto !important'
            },

            '.rbt-close': {
                padding: 0,
                backgroundColor: 'transparent',
                border: 0,
                paddingRight: 7,
                cursor: 'pointer',
            },

            '.rbt-token': {
                backgroundColor: opacify(0.5, theme.colors.primary.normal),
                color: theme.colors.typographic.solid,
                fontSize: theme.font.size.xs,
                paddingTop: 2,
                paddingBottom: 2,

                '.rbt-token-label': {
                    padding: 0,
                }
            },

            '.rbt-token-active': {
                backgroundColor: theme.colors.primary.darken,
            }
        },

        '.rbt-input-hint': {
            // width: 'auto !important'
        },

        '.rbt-menu': {
            ...defaultOptionsStyles,

            a: {
                ...defaultOptionStyles,
                backgroundColor: 'transparent',
                display: 'block',
                textDecoration: 'none',
                color: theme.colors.typographic.solid,
                cursor: 'pointer',

                '.rbt-highlight-text': {
                    backgroundColor: 'transparent',
                },

                '&.active': {
                    backgroundColor: theme.colors.primary.normal,
                }
            }
        },
        'span.sr-only.visually-hidden': {
            display: 'none'
        },
        'div.rbt-aux > button': {
            fontSize: theme.font.size.lg,
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
        }
    }
}

export interface TypeaheadProps {
    size?: SpacingType,
    controlledSort?: boolean,
    onInputChange?: (text: string) => void;
    type: 'normal' | 'async',
    loading?: boolean;
    resultsPerPage?: number;
    onPaginate?: () => void;

    [props: string]: any;
}

export const Typeahead = ({
                              size = 'sm',
                              options,
                              onInputChange,
                              controlledSort = false,
                              type = 'normal',
                              loading = false,
                              resultsPerPage,
                              onPaginate = () => {},
                              ...props
                          }: TypeaheadProps & ReactTypeaheadProps) => {
    const Component = type === 'normal' ? ReactTypeahead : AsyncTypeahead;

    const [sortedOptions, setSortedOptions] = useState<any[]>([]);

    useEffect(() => {
        if (!controlledSort) {
            return
        }
        setSortedOptions([...options]);
    }, [options, options.length, controlledSort])

    const setNormalizedSearchText = (text: string) => {
        if (onInputChange) {
            onInputChange(text);
        }
        if (!controlledSort) {
            return
        }
        const searchText = StrUtils.normalize(text.trim());
        if (!searchText) setSortedOptions([...options]);
        sortedOptions.sort(sortPrioritizingStart(searchText, props.labelKey as any))
    }

    return (
        //@ts-ignore
        <Component
            css={styles(size)}
            isLoading={loading}
            {...typeaheadConfig}
            clearButton={true}
            options={controlledSort ? sortedOptions : options}
            // @ts-ignore
            onInputChange={setNormalizedSearchText}
            onSearch={() => {
            }}
            onPaginate={onPaginate}
            // @ts-ignore
            maxResults={resultsPerPage - 1}
            // @ts-ignore
            minLength={2}
            // @ts-ignore
            paginate
            useCache={false}
            {...props}/>)
};
