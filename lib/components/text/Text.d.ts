import { MeasureEnum, Size, Weight, WeightEnum } from "../../types";
import PropTypes from 'prop-types';
import { JSXElementConstructor, ReactElement } from "react";
declare type TextColor = 'fade' | 'solid';
declare enum TextColorEnum {
    "fade" = "fade",
    "solid" = "solid"
}
export interface TextProps {
    tag?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
    size?: Size;
    weight?: Weight;
    color?: TextColor;
    className?: string;
    children: string | ReactElement | ReactElement[] | ReactElement<any, string | JSXElementConstructor<any>>;
    [props: string]: any;
}
export declare const Text: ({ tag: Tag, size, weight, color, children, className, ...props }: TextProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const TypographicPropTypes: {
    size: PropTypes.Requireable<MeasureEnum>;
    weight: PropTypes.Requireable<WeightEnum>;
    color: PropTypes.Requireable<TextColorEnum>;
    children: PropTypes.Validator<string>;
    className: PropTypes.Requireable<string>;
};
export {};
