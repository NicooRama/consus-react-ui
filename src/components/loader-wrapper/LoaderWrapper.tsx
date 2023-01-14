import PropTypes from 'prop-types';
import { ReactElement } from 'react';
import {Loader} from "../loader/Loader";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {ConsusTheme} from "../../styles/theme.interface";

export interface LoaderWrapperProps {
    loading: boolean,
    size?: number,
    center?: boolean,
    centerLoader?: boolean,
    centerWrapper?: boolean,
    className?: string,
    children: ReactElement | string;
    [props: string]: any;
}

const styles = (theme: ConsusTheme) => ({
    '&.center': {
        margin: '0 auto'
    }
});

export const LoaderWrapper = ({
                                  loading,
                                  children,
                                  size = 36,
                                  center=false,
                                  centerLoader=false,
                                  centerWrapper=false,
                                  className = "",
                              ...props}: LoaderWrapperProps) => {
    if(center){
        centerLoader = true;
        centerWrapper = true;
    }

    return (<div css={styles} className={`${centerWrapper ? 'center' : ''} ${className}`} {...props}>
        {
            loading ? <Loader size={size} center={centerLoader}/> : children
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
