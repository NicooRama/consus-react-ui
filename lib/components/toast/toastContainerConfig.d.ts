/// <reference types="react" />
import 'react-toastify/dist/ReactToastify.css';
export declare const toastContainerConfig: {
    toastClassName: string;
    bodyClassName: string;
    transition: ({ children, position, preventExitTransition, done, nodeRef, isIn }: import("react-toastify").ToastTransitionProps) => JSX.Element;
    position: string;
    autoClose: number;
    hideProgressBar: boolean;
    newestOnTop: boolean;
    closeOnClick: boolean;
    rtl: boolean;
    pauseOnVisibilityChange: boolean;
    draggable: boolean;
    pauseOnHover: boolean;
};
