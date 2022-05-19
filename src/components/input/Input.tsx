import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {SpacingType, Spacings} from "../../types";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {inputStyles} from "./input.styles";

const styles = (size: SpacingType) => (theme: ConsusTheme) => {
    const defaultStyles = inputStyles(size)(theme);
    return {
        ...defaultStyles,
    }
};

export interface InputProps {
    className?: string;
    onFocus?: () => void;
    onChange?: (event: Event) => void;
    onTextChange?: (value: string) => void;
    selectOnFocus?: boolean,
    size?: SpacingType,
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
                   className={`${className} fix-firefox`} {...props}/>)
};

Input.propTypes = {
    selectOnFocus: PropTypes.bool,
    size: PropTypes.oneOf(Spacings),
    onFocus: PropTypes.func,
    onChange: PropTypes.func,
    onTextChange: PropTypes.func,
    className: PropTypes.string,
};
