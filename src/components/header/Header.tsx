import PropTypes from 'prop-types';
import {Link} from "react-router-dom";
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"

const styles = (theme: ConsusTheme) => ({
    backgroundColor: '#343a40',
    position: 'sticky',
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
    paddingLeft: theme.spacing.lg,
    paddingRight: theme.spacing.lg,
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridRowGap: theme.spacing.md,
    gridAutoRows: 'minmax(min-content, max-content)',

    '@media (min-width: 768px)': {
        gridTemplateColumns: 'auto 1fr auto',
        gridColumnGap: theme.spacing.md,
        alignItems: 'center',
    },

    '.home-button': {
        color: theme.colors.primary.darken,
        textDecoration: 'none',
        fontSize: theme.font.size.md,
        '&:hover': {
            color: 'white',
        }
    },

    '.center-buttons': {
        display: 'flex',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,

        '@media (min-width: 768px)': {
            justifySelf: 'center',
        },

        '.link-button': {
            color: 'hsla(0,0%,100%,.5)',
            textDecoration: 'none',
            fontSize: theme.font.size.sm,
            '&:hover, &.active': {
                color: theme.colors.primary.normal,
            },
        }
    },

    '.right-buttons': {
        display: 'flex',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,

        '.link-filled-button': {
            display: 'inline-flex',
            color: theme.colors.primary.darken,
            textDecoration: 'none',
            fontSize: theme.font.size.sm,
            '&:hover': {
                color: 'white',
            },
        }
    }
});

export interface HeaderLink {
    id: string,
    link: string,
    label: string,
}

export interface HeaderProps {
    appName: string,
    active?: string,
    className?: string,
    centerButtons?: HeaderLink[];
    rightButtons?: HeaderLink[];

    [props: string]: any;
}

//TODO: real responsive
export const Header = ({
                           appName,
                           className = "",
                           centerButtons = [],
                           rightButtons = [],
                           active,
                           ...props
                       }: HeaderProps) => {
    // @ts-ignore
    return (<navbar css={styles} className={className} {...props}>
        <Link to={'/'} className={'home-button'}>{appName}</Link>
        <div className={'center-buttons'}>
            {
                centerButtons.map((button) => (
                    <Link to={button.link}
                          className={`link-button ${active === button.id ? 'active' : ''}`}>{button.label}</Link>
                ))
            }
        </div>
        <div className={'right-buttons'}>
            {
                rightButtons.map((button) => (
                    <Link to={button.link} className={'link-filled-button'}>{button.label}</Link>
                ))
            }
        </div>
        {/** @ts-ignore **/}
    </navbar>)
};


const buttonLinkPropTypes = PropTypes.shape({
    id: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
})

Header.propTypes = {
    appName: PropTypes.string.isRequired,
    className: PropTypes.string,
    active: PropTypes.string,
    centerButtons: PropTypes.arrayOf(buttonLinkPropTypes),
    rightButtons: PropTypes.arrayOf(buttonLinkPropTypes),
};
