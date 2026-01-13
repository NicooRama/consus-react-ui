import React from 'react'
import { BaseInput, BaseInputProps } from './BaseInput'
import { PasswordInput } from './password-input/PasswordInput'
import styled, { css } from "styled-components"

const Container = styled.div<{hasRightIcon: boolean}>`
  position: relative;

    ${({hasRightIcon}: any) =>
    hasRightIcon &&
    css`
        input {
            padding-right: 45px;
        }
    `}
`

export const InputRightIconContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    
    &:hover {
        svg {
            cursor: pointer;
            path {
                fill: ${({theme}) => theme.colors.gray.darken};
            }
        }
    }
`


export type InputProps = BaseInputProps
export const Input: React.FC<InputProps> = ({
                          ...props
                      }: BaseInputProps) => {
    if(props.type === 'password') return <PasswordInput {...props} />
    return <Container hasRightIcon={!!props.rightIcon}>
        <BaseInput {...props}/>
        {props.rightIcon}
    </Container>
};
