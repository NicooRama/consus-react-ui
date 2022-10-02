import PropTypes from 'prop-types';
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx, useTheme} from "@emotion/react"
import {getIn} from "../../utils";

export interface IconInterface {
    viewBox: string,
    path: string,

    [props: string]: any
}

export interface IconProps {
    icon: IconInterface;
    className?: string,
    width?: number;
    height?: number;
    title?: string;
    color?: ThemeColorIndex;

    [props: string]: any;
}

const styles = (color: ThemeColorIndex, fill?: string) => (
    (theme: ConsusTheme) => ({
        path: {
            fill: fill || getIn(theme.colors, color)
        }
    })
)

export const Icon = ({
                         icon,
                         className = "",
                         width = 20,
                         height = 20,
                         title,
                         color = 'primary.normal',
                         ...props
                     }: IconProps) => {
    const theme = useTheme() as ConsusTheme;
    return (<svg css={styles(color, icon?.fill)}
                 className={className}
                 width={width}
                 height={height}
                 stroke={getIn(theme.colors, color)}
                 {...icon}
                 {...props}
    >
        <path d={icon.path}/>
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
