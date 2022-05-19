import React from "react";
import PropTypes from "prop-types";
import {Loader} from "../loader/Loader";

const ReactTableLoaderWrapper = (props: any) =>
    <div style={{
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgb(255, 255, 255, 0.8)'
    }}>
        {props.children}
    </div>;

interface Props {
    loading: boolean;
    component: JSX.Element;
}

export const ReactTableLoader = ({loading, component = <Loader/>}: Props) => (
    loading && <ReactTableLoaderWrapper>{component}</ReactTableLoaderWrapper>
);

ReactTableLoader.propTypes = {
    loading: PropTypes.bool
};

