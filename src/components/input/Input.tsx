import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {SpacingType, Spacings} from "../../types";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {inputStyles} from "./input.styles";
import {BaseInput, BaseInputProps} from "./BaseInput";
import {PasswordInput} from "./password-input/PasswordInput";

export type InputProps = BaseInputProps;
export const Input = ({
                          type,
                          ...props
                      }: BaseInputProps) => {
    if(type === 'password') return <PasswordInput {...props} />
    return <BaseInput {...props} />
};
