import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    width: `calc(100% - ${theme.spacing.sm * 2}px)`,
    padding: theme.spacing.sm,
    border: theme.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
});

export interface InputProps {
    className?: string;
    onFocus?: () => void;
    onChange?: (event: Event) => void;
    onTextChange?: (value: string) => void;
    selectOnFocus?: boolean,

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
                          ...props
                      }: InputProps) => {
    const handleFocus = (e: any) => {
        const target = e.target as HTMLInputElement;
        if (selectOnFocus) {
            target.select()
        }
        onFocus();
    }

    const handleChange = (e: any): void => {
        const target = e.target as HTMLInputElement;
        if (onTextChange) {
            onTextChange(target.value);
            return;
        }
        onChange(e);
    }

    return (<input css={styles}
                   onFocus={handleFocus}
                   onChange={handleChange}
                   className={className} {...props}/>)
};

Input.propTypes = {
    selectOnFocus: PropTypes.bool,
    onFocus: PropTypes.func,
    onChange: PropTypes.func,
    onTextChange: PropTypes.func,
    className: PropTypes.string,
};
