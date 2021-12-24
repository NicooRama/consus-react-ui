export type ConsusRender = string | ((item: any) => any);

export enum MeasureEnum {
    xxs = "xxs" ,
    xs = "xs" ,
    sm = "sm" ,
    md = "md" ,
    lg = "lg",
}

export enum TypographicColor {
    fade = "fade",
    solid = "solid",
}

export type Spacing = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type Size = 'xs' | 'sm' | 'md' | 'lg';

export const Sizes = ['xs', 'sm', 'md', 'lg'];
export const Spacings = ['xxs', 'xs', 'sm', 'md', 'lg'];

