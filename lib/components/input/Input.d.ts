import PropTypes from 'prop-types';
import { SpacingType } from "../../types";
export interface InputProps {
    className?: string;
    onFocus?: () => void;
    onChange?: (event: Event) => void;
    onTextChange?: (value: string) => void;
    selectOnFocus?: boolean;
    size?: SpacingType;
    tag?: 'input' | 'textarea';
    [props: string]: any;
}
export declare const Input: {
    ({ className, onFocus, onChange, onTextChange, selectOnFocus, size, tag: Tag, inputRef, ...props }: InputProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        selectOnFocus: PropTypes.Requireable<boolean>;
        size: PropTypes.Requireable<string>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        onChange: PropTypes.Requireable<(...args: any[]) => any>;
        onTextChange: PropTypes.Requireable<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
    };
};
