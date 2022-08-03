/** @jsxImportSource @emotion/react */

import {TopSidebar, TopSidebarProps} from "./TopSidebar";
import {LeftSidebar, LeftSidebarProps} from "./LeftSidebar";

export const Sidebar = ({
                            sections,
                            topButtons,
                            active,
                            isLoggedIn,
                            signInText,
                            signInLink,
                            signUpLink,
                            signUpText
                        }: TopSidebarProps & LeftSidebarProps) => {
    return (<div>
        <TopSidebar isLoggedIn={isLoggedIn}
                    topButtons={topButtons}
                    signInLink={signInLink}
                    signInText={signInText}
                    signUpLink={signUpLink}
                    signUpText={signUpText}
        />
        <LeftSidebar sections={sections} active={active} />
    </div>)
};
