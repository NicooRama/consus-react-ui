import PropTypes from 'prop-types';
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {Button} from "../button/Button";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React from "react";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {mobileMediaQuery} from "../../styles/common";

const styles: any = (color: ThemeColorIndex) => (theme: ConsusTheme) => ({
    '.children': {
        display: 'inline-flex'
    },
    '.icon.with-brother': {
        marginRight: theme.spacing.xxs,
    },
    '&.circle': {
        borderRadius: 50,
        position: 'relative',
        padding: `${theme.spacing.sm / 2}px ${theme.spacing.sm}px`
    },

    '&.mini': {
        fontSize: theme.font.size.xxs,
        padding: `${theme.spacing.xxs}px ${theme.spacing.xxs + 2}px`,
        height: 'auto',
    },
    '&.with-children': {
        width: 'auto',

        [mobileMediaQuery]: {
            width: '100%'
        },
    },

    '&.reversed': {
        border: `1px solid ${theme.colors[color]}`,
        backgroundColor: 'transparent',

        '&.circle': {
            borderRadius: 50,
            position: 'relative',
        },

        '.children': {
            color: theme.colors[color],
            '&:hover': {
                color: 'white',
            }
        },

        svg: {
            path: {
                fill: theme.colors[color],
            }
        },

        '&:hover': {
            transitionDuration: '0.2s',
            backgroundColor: theme.colors[color],
            svg: {
                path: {
                    fill: 'white',
                }
            },
        },

        '&:focus': {
            boxShadow: 'none',
        },

        '&[disabled="true"], &[disabled]': {
            '&:hover': {
                backgroundColor: 'inherit',
                svg: {
                    path: {
                        fill: theme.colors[color],
                    }
                },
            }
        }

    },
    [mobileMediaQuery]: {
        width: '100%'
    },
});

export interface IconButtonProps {
    onClick: (e?: any) => void;
    icon: any,
    color?: ThemeColorIndex,
    variant?: 'normal' | 'reversed'
    mini?: boolean,
    circle?: boolean,
    children?: any;
    className?: string;
    iconClass?: string;

    [props: string]: any;
}

export interface CustomIconButtonProps extends Omit<IconButtonProps, 'icon'> {
}

export const IconButton = ({
                               className = "",
                               icon,
                               iconClass = "",
                               mini = false,
                               circle = false,
                               onClick,
                               children,
                               color = 'primary',
                               variant = 'normal',
                               ...props
                           }: IconButtonProps) => {
    const generateClass = () => {
        let generatedClass = "";
        if (variant === 'reversed') generatedClass += "reversed ";
        if (circle) generatedClass += "circle ";
        if (mini) generatedClass += "mini ";
        if (children) generatedClass += "with-children ";
        generatedClass += className;
        return generatedClass;
    };

    return (<Button className={generateClass()}
                    onClick={onClick}
                    color={color}
                    css={styles(color)}
                    {...props}>
        <FontAwesomeIcon icon={icon} className={`icon ${iconClass} ${!!children && "with-brother"}`}/>
        {(!!children && <div className={"children"}>
            {children}
        </div>) as any}
    </Button>)
};

IconButton.propTypes = {
    active: PropTypes.bool,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    variant: PropTypes.oneOf(['normal', 'reversed']),
    circle: PropTypes.bool,
    mini: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
    color: PropTypes.string,
};
