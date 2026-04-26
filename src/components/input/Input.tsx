import React, { ChangeEvent, FocusEvent, ReactNode, useCallback, useId, useState } from 'react'
import styled from 'styled-components'
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons'
import { BaseInput, BaseInputProps } from './BaseInput'
import { InputFrame } from './InputFrame'
import { ToggleButton } from '../icon-button/ToggleButton'
import { useToggle } from '../../hooks/useToggle'

export { InputRightIconContainer } from './InputFrame'

export type InputSize = 'sm' | 'md' | 'lg'
export type MaskFn = (value: string) => string

export interface InputProps extends Omit<BaseInputProps, 'size' | 'onChange'> {
    label?: string
    helperText?: string
    errorText?: string
    leftIcon?: ReactNode
    rightIcon?: ReactNode
    required?: boolean
    size?: InputSize
    mask?: string | MaskFn
    format?: (value: string) => string
    rawValue?: boolean
    id?: string
    type?: 'text' | 'email' | 'password'
    value?: string
    defaultValue?: string
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void
    onTextChange?: (value: string) => void
    initialPasswordHidden?: boolean
}

const PasswordToggle = styled(ToggleButton).attrs({ variant: 'tertiary', color: 'gray.black' })`
    cursor: pointer;
    width: fit-content;
`

const isMaskToken = (ch: string) => ch === '#' || ch === 'A' || ch === '*'

function applyPatternMask(value: string, pattern: string): { masked: string; raw: string } {
    let candidates = ''
    for (let i = 0; i < value.length; i++) {
        const patChar = pattern[i]
        if (patChar !== undefined && !isMaskToken(patChar)) {
            if (value[i] !== patChar) candidates += value[i]
        } else {
            candidates += value[i]
        }
    }

    let masked = ''
    let raw = ''
    let pi = 0
    let ci = 0
    while (pi < pattern.length && ci < candidates.length) {
        const tok = pattern[pi]
        const ch = candidates[ci]
        if (tok === '#') {
            if (/\d/.test(ch)) {
                masked += ch
                raw += ch
                pi++
            }
            ci++
        } else if (tok === 'A') {
            if (/[a-zA-Z]/.test(ch)) {
                masked += ch
                raw += ch
                pi++
            }
            ci++
        } else if (tok === '*') {
            masked += ch
            raw += ch
            pi++
            ci++
        } else {
            masked += tok
            if (ch === tok) ci++
            pi++
        }
    }
    return { masked, raw }
}

function maskToPlaceholder(pattern: string): string {
    return pattern.replace(/[#A*]/g, ' ')
}

export const Input: React.FC<InputProps> = (props) => {
    if (props.type === 'password' && props.mask) {
        console.warn('[Input] `mask` is incompatible with `type="password"`')
    }
    return <InputImpl {...props} />
}

const InputImpl: React.FC<InputProps> = ({
    label,
    helperText,
    errorText,
    leftIcon,
    rightIcon,
    required = false,
    size = 'md',
    mask,
    format,
    rawValue = false,
    id,
    type = 'text',
    disabled,
    placeholder,
    value,
    defaultValue,
    onChange,
    onTextChange,
    onBlur,
    initialPasswordHidden = true,
    ...props
}) => {
    const reactId = useId()
    const inputId = id ?? reactId
    const helperId = `${inputId}-helper`
    const hasError = !!errorText
    const helperContent = errorText ?? helperText
    const isPassword = type === 'password'
    const [passwordHidden, { toggle: togglePassword }]: any = useToggle(initialPasswordHidden)
    const effectiveType = isPassword ? (passwordHidden ? 'password' : 'text') : type
    const effectiveRightIcon = isPassword ? (
        <PasswordToggle
            enabled={passwordHidden}
            enabledIcon={faEyeSlash}
            disabledIcon={faEye}
            onClick={togglePassword}
        />
    ) : rightIcon

    const computeMasked = useCallback(
        (input: string): { masked: string; raw: string } => {
            if (!mask) return { masked: input, raw: input }
            if (typeof mask === 'function') {
                return { masked: mask(input), raw: input }
            }
            return applyPatternMask(input, mask)
        },
        [mask],
    )

    const isControlled = value !== undefined
    const [internal, setInternal] = useState<string>(
        () => computeMasked(((value ?? defaultValue ?? '') as string)).masked,
    )
    const [formattedOverride, setFormattedOverride] = useState<string | null>(null)

    const baseDisplayed = isControlled ? computeMasked(value as string).masked : internal
    const displayed = formattedOverride ?? baseDisplayed

    const derivedPlaceholder =
        placeholder ?? (typeof mask === 'string' ? maskToPlaceholder(mask) : undefined)

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const next = e.target.value
        const { masked, raw } = computeMasked(next)
        if (formattedOverride !== null) setFormattedOverride(null)
        if (!isControlled) setInternal(masked)

        const emitted = rawValue ? raw : masked
        if (onTextChange) onTextChange(emitted)
        if (onChange) {
            const synthetic = {
                ...e,
                target: { ...e.target, value: emitted },
                currentTarget: { ...e.currentTarget, value: emitted },
            } as ChangeEvent<HTMLInputElement>
            onChange(synthetic)
        }
    }

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
        if (format) {
            const formatted = format(displayed)
            setFormattedOverride(formatted)
            if (!isControlled) setInternal(formatted)
        }
        onBlur?.(e)
    }

    return (
        <InputFrame
            label={label}
            helperText={helperText}
            errorText={errorText}
            leftIcon={leftIcon}
            rightIcon={effectiveRightIcon}
            required={required}
            disabled={disabled}
            htmlFor={inputId}
            helperId={helperId}
        >
            <BaseInput
                {...props}
                id={inputId}
                size={size}
                type={effectiveType}
                disabled={disabled}
                required={required}
                aria-required={required || undefined}
                aria-invalid={hasError || undefined}
                aria-describedby={helperContent ? helperId : undefined}
                placeholder={derivedPlaceholder}
                value={displayed}
                onChange={handleChange as any}
                onBlur={handleBlur as any}
            />
        </InputFrame>
    )
}
