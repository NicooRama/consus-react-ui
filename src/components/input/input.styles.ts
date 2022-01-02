import {Spacing} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";

export const inputStyles = (size: Spacing) => (theme: ConsusTheme) => ({
    maxWidth: "-webkit-fill-available",
    width: '100%',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
});
