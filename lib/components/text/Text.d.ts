/// <reference types="react" />
import { Size, Weight } from "../../types";
declare type TextColor = 'fade' | 'solid';
export interface TextProps {
    tag?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
    size?: Size;
    weight?: Weight;
    color?: TextColor;
    className?: string;
    children: any;
    [props: string]: any;
}
export declare const Text: import("react").ForwardRefExoticComponent<Pick<TextProps, keyof TextProps> & import("react").RefAttributes<unknown>>;
export {};
