import PropTypes from 'prop-types';
import { ReactElement } from 'react';
import {Loader} from "../loader/Loader";

export interface LoaderWrapperProps {
    loading: boolean,
    size?: number,
    center?: boolean,
    className?: string,
    children: ReactElement | string;
}

export const LoaderWrapper = ({
                                  loading,
                                  children,
                                  size = 36,
                                  center=false,
                                  className = ""}: LoaderWrapperProps) => {
    return (<div className={className}>
        {
            loading ? <Loader size={size} center={center}/> : children
        }
    </div>)
};

LoaderWrapper.propTypes = {
    loading: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
