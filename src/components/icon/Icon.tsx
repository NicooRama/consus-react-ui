import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"

export interface IconProps {
    icon: { viewBox: string, path: string };
    className?: string,
    width?: number;
    height?: number;
    title?: string;
    color?: string;
    [props: string]: any;
}

const styles = (color?: string) => (
    (theme: ConsusTheme) => ({
        path: {
            fill: color || theme.colors.primary
        }
    })
)

export const Icon = ({
                         icon,
                         className = "",
                         width = 20,
                         height = 20,
                         title,
                         color,
                         ...props
                     }: IconProps) => {
    return (<svg css={styles(color)}
                 className={className}
                 width={width}
                 height={height}
                 viewBox={icon.viewBox}
                 {...props}
    >
        <path fillRule="evenodd" clipRule="evenodd" d={icon.path}/>
        <title>{title}</title>
    </svg>)
};

Icon.propTypes = {
    icon: PropTypes.shape({
        path: PropTypes.string,
        viewBox: PropTypes.string,
    }).isRequired,
    color: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    className: PropTypes.string,
    onClick: PropTypes.func,
};
