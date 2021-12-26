import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
import {ActiveIndicator} from "../active-indicator/ActiveIndicator";
import {ConsusTheme} from "../../styles/theme.interface";
import {card} from "../../styles/common";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";
import {Card} from "../card/Card";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
export const styles = (theme: ConsusTheme) => ({
    padding: 0,
    display: 'flex',

    '.card-content': {
        padding: '24px 24px 22px 16px',
        width: '98%'
    },

    '&.clickeable': {
        cursor: 'pointer',
    }
});

export interface ListCardProps {
    children: ReactElement | string;
    clickeable?: boolean;
    onClick?: () => void;
    active?: boolean;
    className?: string;
}

export const ListCard = ({
                             children,
                             onClick,
                             active,
                             className = ""
                         }: ListCardProps) => {
    const handleClick = onClick || (() => {
    });

    return (<Card css={styles}
                  className={`${className} ${!!onClick ? 'clickeable' : ''}`}>
        <ActiveIndicator active={active}/>
        <ButtonWrapper onClick={handleClick}
                       className={'card-content'}
                       inherit>
            <div>
                {children}
            </div>
        </ButtonWrapper>
    </Card>)
};

ListCard.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    clickeable: PropTypes.bool,
};
