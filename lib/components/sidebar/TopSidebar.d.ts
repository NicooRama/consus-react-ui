import { SidebarButton } from "./sidebar.interfaces";
export interface TopSidebarProps {
    topButtons?: SidebarButton[];
    signInText?: string;
    signUpText?: string;
    signInLink?: string;
    signUpLink?: string;
}
export declare const TopSidebar: ({ topButtons, signInText, signUpText, signInLink, signUpLink, }: TopSidebarProps) => import("@emotion/react/jsx-runtime").JSX.Element;
