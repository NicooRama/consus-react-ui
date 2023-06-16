import {DatePickerGlobalStyles} from "../date-picker/DatePickerGlobalStyles.tsx";
import {TypeaheadGlobalStyles} from "../input/typeahead/typeahead.styles.ts";
import {ScrollbarStyles} from "../scrollbar/scrollbar.styles.tsx";

export const ConsusGlobalStyles = () => {
    return (<>
        <DatePickerGlobalStyles/>
        <TypeaheadGlobalStyles />
        <ScrollbarStyles />
    </>)
};
