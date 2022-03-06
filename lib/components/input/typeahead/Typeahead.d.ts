import PropTypes from 'prop-types';
import { TypeaheadProps as ReactTypeaheadProps } from "react-bootstrap-typeahead/types/types";
import 'react-bootstrap-typeahead/css/Typeahead.css';
import { SpacingType } from "../../../types";
export interface TypeaheadProps {
    size?: SpacingType;
    [props: string]: any;
}
export declare const Typeahead: {
    ({ size, options, ...props }: TypeaheadProps & ReactTypeaheadProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
