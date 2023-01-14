import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    '.loader': {
        border: '4px solid rgba(0, 0, 0, 0.1)',
        borderRadius: "50%",
        borderLeftColor: theme.colors.primary.normal,
        animation: "spin 1s ease infinite",

        "@keyframes spin": {
            "0%": {
                transform: "rotate(0deg)"
            },
            "100%": {
                transform: "rotate(360deg)"
            }
        }
    },
    '&.center': {
        width: "100%",
        display: "flex",
        justifyContent: "center"
    }
});

export const Loader = ({size = 36, center=true, className = "", ...props}) => {
    return (<div css={styles} className={`${className} ${center ? 'center': ''}`} {...props}>
        <div className={'loader'} style={{width: size, height: size}}/>
    </div>)
};

Loader.propTypes = {
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
