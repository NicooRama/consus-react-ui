import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {normalizeDisplay} from "@consus/js-utils";
import {Button} from "../button/Button";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (minWidth: number) => (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`,
    gridGap: theme.spacing.xxs,
    button: {
        marginRight: 0,
        marginBottom: 0,
    },
});

export interface ButtonTabsProps {
    minWidth?: number,
    items: any[],
    selected?: any,
    render?: any,
    className?: string,
    buttonProps?: object;
    onClick: (item: any) => void,
    [props: string]: any;
}

export const ButtonTabs = ({
                               minWidth = 140,
                               items,
                               selected,
                               render,
                               className = "",
                               onClick,
    buttonProps = {},
    ...props
                           }: ButtonTabsProps) => {
    render = normalizeDisplay(render) as (item: any) => string;
    const isActive = (item: any) => item === selected;

    return (<div css={styles(minWidth)} className={className} {...props}>
        {
            items.map((item, key) =>
                <Button key={key} onClick={() => onClick(item)} active={isActive(item)} {...buttonProps}>
                    {render(item)}
                </Button>
            )
        }
    </div>)
};

ButtonTabs.propTypes = {
    className: PropTypes.string,
    minWidth: PropTypes.number,
    items: PropTypes.array.isRequired,
    selected: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};
