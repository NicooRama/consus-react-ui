import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
/** @jsx jsx */
import {jsx} from '@emotion/react';
import {ActiveIndicator} from "../active-indicator/ActiveIndicator";
import {ConsusTheme} from "../../styles/theme.interface";
import {card} from "../../styles/common";

export const styles = (theme: ConsusTheme) => ({
    ...card(theme.colors),
    display: 'flex',

    '.card-content': {
        padding: '24px 24px 22px 16px',
        width: '98%'
    },

    '.clickeable': {
        cursor: 'pointer',
    }
});

export interface ListCardProps {
    children: ReactElement | string;
    clickeable?: boolean;
    onClick?: () => void;
    active: boolean;
    className?: string;
}

export const ListCard = ({
                             children,
                             clickeable = true,
                             onClick = () => {},
                             active,
                             className = ""
                         }: ListCardProps) => {
    return (<div css={styles} className={`${className} ${clickeable ? 'clickeable' : ''}`} onClick={onClick}>
        <ActiveIndicator active={active}/>
        <div className={'card-content'}>
            {children}
        </div>
    </div>)
};

ListCard.propTypes = {
    active: PropTypes.bool.isRequired,
    onClick: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    clickeable: PropTypes.bool,
};
