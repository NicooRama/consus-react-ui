import PropTypes from 'prop-types';
import {ConsusTheme, ThemeColorIndex} from '../../styles/theme.interface';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {getIn} from "../../utils";
const styles: any = (color: ThemeColorIndex) => (theme: ConsusTheme) => ({
    zIndex: 1,
    background: "white",
    borderRadius: "50px",
    fontSize: "22px",
    cursor: "pointer",
    transitionDuration: "0.15s",

    path: {
        transition: "0.3s",
        fill: "#0000004f"
    },

    "&:hover path": {
        fill: getIn(theme.colors, color),
    },

    "&.active path": {
        fill: getIn(theme.colors, color),
    },

    '&.on-corner': {
        position: "absolute",
        right: "-10px",
        top: "-10px",
    }
});

export interface InteractiveButtonProps {
    icon: any,
    active?: boolean,
    onClick: () => void,
    color?: ThemeColorIndex,
    onCorner?: boolean,
    className?: string,
    [props: string]: any;
}

export const InteractiveButton = ({
                                      icon,
                                      onClick,
                                      color = 'primary.normal',
                                      onCorner = false,
                                      active = false,
                                      className = "",
                                      ...props
                                  }: InteractiveButtonProps) => {
    return (
        <ButtonWrapper css={styles(color)} className={`${!!onCorner ? 'on-corner' : ''} ${active ? 'active' : ''} ${className}`} onClick={onClick}>
            <FontAwesomeIcon icon={icon} {...props}/>
        </ButtonWrapper>
    )
};

InteractiveButton.propTypes = {
    className: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
    active: PropTypes.bool,
    onCorner: PropTypes.bool,
    color: PropTypes.string,
    onClick: PropTypes.func.isRequired,
};
