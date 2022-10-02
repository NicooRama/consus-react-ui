import {SpacingType} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";

export const inputStyles = (size: SpacingType) => (theme: ConsusTheme) => ({
    width: 'fill-available',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    backgroundColor: 'white',
    // lineHeight: 0,

    '&.fix-firefox': {
        width: '-moz-available',
    },

    '&:disabled': {
        backgroundColor: theme.colors.disabled
    }
});
