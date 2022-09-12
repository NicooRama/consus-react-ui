import PropTypes from 'prop-types';
import "react-datepicker/dist/react-datepicker.css";
export interface DatePickerProps {
    onChange: (date: Date) => void;
    selected?: Date;
    startDate?: Date;
    endDate?: Date;
    inline?: boolean;
    showTimeSelect?: boolean;
    selectsStart?: boolean;
    selectsEnd?: boolean;
    [props: string]: any;
}
export declare const DatePicker: {
    ({ onChange, inline, ...props }: DatePickerProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        inline: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
        selected: PropTypes.Requireable<Date>;
    };
};
