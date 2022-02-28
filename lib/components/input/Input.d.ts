import PropTypes from 'prop-types';
import { Spacing } from "../../types";
export interface InputProps {
    className?: string;
    onFocus?: () => void;
    onChange?: (event: Event) => void;
    onTextChange?: (value: string) => void;
    selectOnFocus?: boolean;
    size?: Spacing;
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
