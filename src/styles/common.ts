import {ConsusColors} from "./theme.interface";

export const mobileMediaQuery = '@media (max-width: 991px)';

export const border = (colors: ConsusColors) => `1px solid ${colors.border}`;
export const boxShadow = (color = 'rgba(0, 0, 0, 0.15)') => `0px 2px 5px ${color}`;
export const borderRadius = 4;
export const transitionDuration = '1s';

export const fullBorder = (colors: ConsusColors) => ({
    border: border(colors),
    borderRadius
});

export const card = (colors: ConsusColors) => ({
    ...fullBorder(colors),
    boxShadow: boxShadow(),

    '&.active': {
        boxShadow: boxShadow(colors.primary.normal),
        borderColor: colors.primary,
        transitionDuration: '0.8s'
    },
});

export const flexCenter = {
    display: 'flex',
    alignItems: 'center'
};

export const allInline = {
    '& > *': {
        display: 'inline-block',
        marginRight: '0.25rem',
    }
};
