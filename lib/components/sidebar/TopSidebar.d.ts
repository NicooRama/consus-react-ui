import { SidebarButton } from "./sidebar.interfaces";
export interface TopSidebarProps {
    isLoggedIn?: boolean;
    topButtons?: SidebarButton[];
    signInText?: string;
    signInLink?: string;
    signUpText?: string;
    signUpLink?: string;
    logoutText?: string;
    logoutLink?: string;
}
export declare const TopSidebar: ({ topButtons, isLoggedIn, signInText, signUpText, logoutText, signInLink, signUpLink, logoutLink, }: TopSidebarProps) => import("@emotion/react/jsx-runtime").JSX.Element;
