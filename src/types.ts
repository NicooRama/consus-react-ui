export type ConsusRender = string | ((item: any) => any);

export enum MeasureEnum {
    xxs = "xxs" ,
    xs = "xs" ,
    sm = "sm" ,
    md = "md" ,
    lg = "lg",
    xlg = "lg",
}

export enum TypographicColor {
    fade = "fade",
    solid = "solid",
}

export enum WeightEnum {
    bold = 'bold',
    semiBold = 'semiBold',
    regular = 'regular',
    light = 'light'
}

export type SpacingType = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type Size = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type Weight = 'bold' | 'semiBold' | 'regular' | 'light';

export const Sizes = ['xs', 'sm', 'md', 'lg'];
export const Spacings = ['xxs', 'xs', 'sm', 'md', 'lg'];

