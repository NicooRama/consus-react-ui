import PropTypes from 'prop-types';
import { ReactElement } from 'react';
export interface DroppablePanelProps {
    onDrop: (event: any, id: string) => void;
    children: ReactElement | ReactElement[] | string;
    className?: string;
    [props: string]: any;
}
export declare const DroppablePanel: {
    ({ onDrop, children, className, ...props }: DroppablePanelProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        onDrop: PropTypes.Validator<(...args: any[]) => any>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
    };
};
