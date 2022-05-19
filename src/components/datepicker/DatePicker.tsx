import PropTypes from 'prop-types';
import "react-datepicker/dist/react-datepicker.css";
import DatePickerLib from "react-datepicker";
import {configDatePicker, datePickerCustomOptions} from "./datePickerConfig";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
configDatePicker();

export interface DatePickerProps {
    onChange: (date: Date) => void,
    selected?: Date,
    startDate?: Date,
    endDate?: Date,
    inline?: boolean,
    showTimeSelect?: boolean,
    selectsStart?: boolean,
    selectsEnd?: boolean,
    className?: string,
    [props: string]: any;
}

export const DatePicker = ({
                               className = "",
                               onChange,
                               inline = true,
                               ...props
                           }: DatePickerProps) => {
    return (<DatePickerLib {...datePickerCustomOptions}
                       onChange={onChange}
                       inline={inline}
                       {...props}
        />)
};

DatePicker.propTypes = {
    inline: PropTypes.bool,
    className: PropTypes.string,
    selected: PropTypes.instanceOf(Date),
};

