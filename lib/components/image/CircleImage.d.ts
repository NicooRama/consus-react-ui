import { ImageProps } from "./Image";
export interface CircleImageProps extends ImageProps {
    size?: number;
    clickeable?: boolean;
}
export declare const CircleImage: ({ size, clickeable, ...props }: CircleImageProps) => import("@emotion/react/jsx-runtime").JSX.Element;
