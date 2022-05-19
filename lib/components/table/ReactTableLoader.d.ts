/// <reference types="react" />
import PropTypes from "prop-types";
interface Props {
    loading: boolean;
    component: JSX.Element;
}
export declare const ReactTableLoader: {
    ({ loading, component }: Props): false | import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        loading: PropTypes.Requireable<boolean>;
    };
};
export {};
