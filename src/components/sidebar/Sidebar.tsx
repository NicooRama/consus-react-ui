/** @jsxImportSource @emotion/react */
import styled from "@emotion/styled";
import {Button, IconButton} from "../..";
import {IconProps} from "../icon/Icon";

interface Props {
    sections: SidebarSection[];
}

interface SidebarSection {
    title?: string;
    buttons: SidebarButton[];
}

interface SidebarButton {
    icon: { viewBox: string, path: string },
    to: string;
    label: string;
}

const SidebarButton = styled.button`
`

const Section = styled.div`
`

export const Sidebar = ({sections}: Props) => {
    return (<nav>
        {
            sections.map((section, i) => (
                <Section key={i}>
                    {
                        section.buttons.map((button) => (
                            <SidebarButton>
                                {button.label}
                            </SidebarButton>
                        ))
                    }
                </Section>
            ))
        }
    </nav>)
};
