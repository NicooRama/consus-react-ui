import { SidebarButton } from "./sidebar.interfaces";
export interface LeftSidebarProps {
    sections: SidebarSection[];
    active?: string;
}
interface SidebarSection {
    title?: string;
    buttons: SidebarButton[];
}
export declare const LeftSidebar: ({ sections, active, }: LeftSidebarProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export {};
