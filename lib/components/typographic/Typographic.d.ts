import { MeasureEnum, Size } from "../../types";
import PropTypes from 'prop-types';
declare type TextColor = 'fade' | 'solid';
declare enum TextColorEnum {
    "fade" = "fade",
    "solid" = "solid"
}
declare type TextVariant = 'body' | 'subtitle' | 'title';
interface TypographicSpecifiedProps {
    tag: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
    variant: TextVariant;
}
export interface TypographicProps {
    size?: Size;
    color?: TextColor;
    className?: string;
    children: string;
    [props: string]: any;
}
export declare const Typographic: ({ tag: Tag, size, color, variant, children, className, ...props }: TypographicProps & TypographicSpecifiedProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const TypographicPropTypes: {
    size: PropTypes.Requireable<MeasureEnum>;
    color: PropTypes.Requireable<TextColorEnum>;
    children: PropTypes.Validator<string>;
    className: PropTypes.Requireable<string>;
};
export {};
