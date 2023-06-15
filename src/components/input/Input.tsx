import React from 'react'
import { BaseInput, BaseInputProps } from './BaseInput'
import { PasswordInput } from './password-input/PasswordInput'

export type InputProps = BaseInputProps
export const Input: React.FC<InputProps> = ({
                          type,
                          ...props
                      }: BaseInputProps) => {
    if(type === 'password') return <PasswordInput {...props} />
    return <BaseInput {...props} />
};
