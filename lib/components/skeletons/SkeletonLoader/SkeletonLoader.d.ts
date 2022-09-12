import { ReactElement } from 'react';
interface Props {
    loading: boolean;
    skeleton: ReactElement;
    children: any;
}
export declare const SkeletonLoader: ({ loading, skeleton, children }: Props) => any;
export {};
