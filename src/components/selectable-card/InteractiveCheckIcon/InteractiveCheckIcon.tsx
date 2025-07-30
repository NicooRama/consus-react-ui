import styled, { css } from 'styled-components';
import { Icon } from '../../icon/Icon';
import { fontAwesomeToIcon } from '../../icon/icon.utils';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

export const InteractiveCheckIcon = styled(Icon).attrs({icon: fontAwesomeToIcon(faCheckCircle), color: 'primary.normal'})<{active: boolean}>`
    position: absolute;
    top: 4px;
    right: 4px;
    
    opacity: 0;
    transform: scale(0.8);
    transition: all 0.3s ease;

    ${({active}: any) => active && css`
        opacity: 1;
        transform: scale(1);
    `}
`