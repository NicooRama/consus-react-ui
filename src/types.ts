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
}

export type SpacingType = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'x1' | 'x2' | 'x3' | 'x4';
export type Size = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'xxlg' | 'xxxlg';
export type Weight = 'bold' | 'semiBold' | 'regular';

export const Sizes = ['xs', 'sm', 'md', 'lg'];
export const Spacings = ['xxs', 'xs', 'sm', 'md', 'lg'];

