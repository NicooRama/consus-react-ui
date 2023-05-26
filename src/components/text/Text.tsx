/** @jsxImportSource @emotion/react */
import {Size, Weight} from "../../types";
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {getIn} from "../../utils";

type TextColor = 'fade' | 'solid';

export interface TextProps {
    tag?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span",
    size?: Size,
    weight?: Weight,
    color?: TextColor,
    className?: string;
    children: any;
    [props: string]: any;
}

const styles = (size: Size, weight: Weight, color: TextColor | ThemeColorIndex) => (theme: ConsusTheme) => {
    const normalizedColor = color === 'fade' || color === 'solid' ? `typographic.${color}` : color;
    return ({
        margin: 0,
        fontSize: theme.font.size[size],
        fontWeight: theme.font.weight[weight],
        color: getIn(theme.colors, normalizedColor),
    })
}

export const Text = ({
                         tag: Tag = "p",
                         size = "sm",
                         weight = 'regular',
                         color = "solid",
                         children,
                         className,
                         href,
                         ...props
                     }: TextProps) => {
    // @ts-ignore
    return <Tag css={styles(size, weight, color)}
                className={className}
                ref={href}
                {...props}>
        {children}
    </Tag>
}
