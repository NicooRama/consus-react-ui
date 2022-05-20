import React, { ReactElement } from 'react';

interface Props {
    loading: boolean;
    skeleton: ReactElement;
    children: any;
}

export const SkeletonLoader = ({loading, skeleton, children}: Props) => (
    loading ? skeleton : children
)
