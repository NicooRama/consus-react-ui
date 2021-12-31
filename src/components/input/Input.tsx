import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {Spacing, Spacings} from "../../types";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"

const styles = (size: Spacing) => (theme: ConsusTheme) => ({
    maxWidth: "-webkit-fill-available",
    width: '100%',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
});

export interface InputProps {
    className?: string;
    onFocus?: () => void;
    onChange?: (event: Event) => void;
    onTextChange?: (value: string) => void;
    selectOnFocus?: boolean,
    size?: Spacing,
    tag?: 'input' | 'textarea',
    [props: string]: any
}

export const Input = ({
                          className = "",
                          onFocus = () => {
                          },
                          onChange = () => {
                          },
                          onTextChange,
                          selectOnFocus = true,
                          size = 'sm',
                          tag: Tag = 'input',
                          inputRef,
                          ...props
                      }: InputProps) => {
    const handleFocus = (e: any) => {
        const target = e.target as any;
        if (selectOnFocus) {
            target.select()
        }
        onFocus();
    }

    const handleChange = (e: any): void => {
        const target = e.target as any;
        if (onTextChange) {
            onTextChange(target.value);
            return;
        }
        onChange(e);
    }

    //testear textarea

    return (<Tag css={styles(size)}
                 ref={inputRef}
                   onFocus={handleFocus}
                   onChange={handleChange}
                   className={className} {...props}/>)
};

Input.propTypes = {
    selectOnFocus: PropTypes.bool,
    size: PropTypes.oneOf(Spacings),
    onFocus: PropTypes.func,
    onChange: PropTypes.func,
    onTextChange: PropTypes.func,
    className: PropTypes.string,
};
