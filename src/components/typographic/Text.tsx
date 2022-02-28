import {MeasureEnum, Size, Weight, WeightEnum} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";
import PropTypes from 'prop-types';
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react";

type TextColor = 'fade' | 'solid';

enum TextColorEnum {
    "fade" = "fade",
    "solid" = "solid",
};

type TextVariant = 'body' | 'subtitle' | 'title';

interface TypographicSpecifiedProps {
    tag: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div",
    variant: TextVariant,
}

export interface TypographicProps {
    size?: Size,
    weight?: Weight,
    color?: TextColor,
    className?: string;
    children: string;

    [props: string]: any;
}

const styles = (size: Size, weight: Weight, color: TextColor) => (theme: ConsusTheme) => {
    return ({
        margin: 0,
        fontSize: theme.font.size[size],
        fontWeight: theme.font.weight[weight],
        color: theme.colors.typographic[color],
    })
}

export const Text = ({
                                tag: Tag = "p",
                                size = "sm",
                                weight = 'regular',
                                color = "solid",
                                children,
                                className,
                                ...props
                            }: TypographicProps & TypographicSpecifiedProps) => (
    // @ts-ignore
    <Tag css={styles(size, weight, color, variant)}
         className={`${size} color-${color} ${className}`}
         {...props}>
        {children}
    </Tag>
);

export const TypographicPropTypes = {
    size: PropTypes.oneOf(Object.values(MeasureEnum)),
    weight: PropTypes.oneOf(Object.values(WeightEnum)),
    color: PropTypes.oneOf(Object.values(TextColorEnum)),
    children: PropTypes.string.isRequired,
    className: PropTypes.string,
};
