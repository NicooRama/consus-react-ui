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
                            signUpText,
                            logoutText,
                            logoutLink,
    ...props
                        }: TopSidebarProps & LeftSidebarProps) => {
    return (<div {...props}>
        <TopSidebar isLoggedIn={isLoggedIn}
                    topButtons={topButtons}
                    signInLink={signInLink}
                    signInText={signInText}
                    signUpLink={signUpLink}
                    signUpText={signUpText}
                    logoutText={logoutText}
                    logoutLink={logoutLink}
        />
        <LeftSidebar sections={sections} active={active}/>
    </div>)
};
