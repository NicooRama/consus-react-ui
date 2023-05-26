import styled from "@emotion/styled";
import {ToggleButton} from "../../icon-button/ToggleButton";
import {mobileMediaQuery} from "../../../styles/common";
import {useToggle} from "../../hooks/useToggle";
import {faEye, faEyeSlash} from "@fortawesome/free-regular-svg-icons";
import {useTheme} from "@emotion/react";
import {BaseInput, BaseInputProps} from "../BaseInput";

const Container = styled.div`
  position: relative;

  .password-input {
    padding-right: 45px;
  }
`

const SwitchMaskButton = styled(ToggleButton)`
  position: absolute;
  padding: ${({theme}: any) => theme.spacing.sm - 1}px ${({theme}: any) => theme.spacing.sm}px;
  right: 0;
  top: 0;

  width: fit-content;

  ${mobileMediaQuery} {
    width: fit-content;
  }
`

export interface PasswordInputProps extends BaseInputProps {
    initialHidden?: boolean;
}

export const PasswordInput = ({
                                  initialHidden = true,
                                  ...props
                              }: PasswordInputProps) => {
    const [enabled, {toggle}]: any = useToggle(initialHidden);
    const theme = useTheme();

    return (
        <Container theme={theme}>
            <BaseInput {...props} type={enabled ? 'password' : 'text'} className={'password-input'}/>
            <SwitchMaskButton enabled={enabled}
                              enabledIcon={faEyeSlash}
                              disabledIcon={faEye}
                              onClick={toggle}
                              color={'gray.darkest'}
                              variant={'tertiary'}
                              theme={theme}
            />
        </Container>
    )
}