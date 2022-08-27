import {ConsusTheme} from "../../styles/theme.interface";

export const optionsStyles = (theme: ConsusTheme) => ({
    border: `solid 1px ${theme.colors.inputs.border}`,
    borderRadius: theme.inputs.borderRadius,
    cursor: 'pointer',
    width: 'inherit',
    backgroundColor: 'white',
    color: theme.colors.typographic.solid,
    borderColor: theme.colors.inputs.border,
    paddingTop: theme.spacing.xxs,
    paddingBottom: theme.spacing.xxs,
    marginTop: -1,
    zIndex: 1,
    maxHeight: 152,
    overflow: 'auto',
})

export const optionStyles = (theme: ConsusTheme) => ({
    width: 'inherit',
    padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
    textAlign: 'left',
    fontSize: theme.font.size.sm,
    '&:hover, &:focus': {
        backgroundColor: theme.colors.primary.normal,
        transitionDuration: '0.2s',
    },
    '&:first-of-type': {
        borderTopLeftRadius: theme.inputs.borderRadius,
        borderTopRightRadius: theme.inputs.borderRadius,
    },
    '&:last-of-type': {
        borderBottomLeftRadius: theme.inputs.borderRadius,
        borderBottomRightRadius: theme.inputs.borderRadius,
    },
})
