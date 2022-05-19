import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {DatePicker} from "./DatePicker";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {mobileMediaQuery} from "../../styles/common";
const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridGap: theme.spacing.md,
    width: 'fit-content',

    [mobileMediaQuery]: {
        gridTemplateColumns: '1fr',
    }

});

export interface RangeDatePickerProps {
    startDate: Date,
    endDate: Date,
    onStartChange: (date: Date) => void,
    onEndChange: (date: Date) => void,
    className?: string,
    [props: string]: any;
}

export const RangeDatePicker = ({
                                    startDate,
                                    onStartChange,
                                    endDate,
                                    onEndChange,
                                    className = "",
                                    ...props
                                }: RangeDatePickerProps) => {
    return (<div css={styles}
                 className={className}>
        <DatePicker
            showTimeSelect={false}
            inline
            selectsStart
            {...props}
            selected={startDate}
            startDate={startDate}
            endDate={endDate}
            onChange={onStartChange}
        />
        <DatePicker
            showTimeSelect={false}
            inline
            selectsEnd
            {...props}
            selected={endDate}
            startDate={startDate}
            endDate={endDate}
            onChange={onEndChange}
        />
    </div>)
};

RangeDatePicker.propTypes = {
    className: PropTypes.string,
    startDate: PropTypes.instanceOf(Date),
    endDate: PropTypes.instanceOf(Date),
};
