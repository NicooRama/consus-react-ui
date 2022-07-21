import { TypeaheadProps as ReactTypeaheadProps } from "react-bootstrap-typeahead/types/types";
import 'react-bootstrap-typeahead/css/Typeahead.css';
import { SpacingType } from "../../../types";
export interface TypeaheadProps {
    size?: SpacingType;
    controlledSort?: boolean;
    [props: string]: any;
}
export declare const Typeahead: ({ size, options, controlledSort, ...props }: TypeaheadProps & ReactTypeaheadProps) => import("@emotion/react/jsx-runtime").JSX.Element;
