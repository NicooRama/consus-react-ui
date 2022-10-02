/** @jsxImportSource @emotion/react */

import styled from "@emotion/styled";
import {Icon, IconInterface} from "../../../icon/Icon";

export interface RichInputControlButtonProps {
    active: boolean,
    label: string,
    icon: IconInterface,
    onMouseDown: (e: any) => void;

    [props: string]: any;
}

const ControlButton = styled.span`
  cursor: pointer;
`

export const RichInputControlButton = ({
                                           label,
    icon,
                                           active,
                                           onMouseDown,
                                           ...props
                                       }: RichInputControlButtonProps) => {
    return (<ControlButton onMouseDown={onMouseDown}
                           {...props}
    >
        <Icon icon={icon}
              color={active ? 'primary.darken' : 'gray.darken'}
              width={16}
              height={16}
              title={label}
        />
    </ControlButton>)
};
