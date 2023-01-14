/** @jsxImportSource @emotion/react */
import {useTheme} from "@emotion/react";
import styled from "@emotion/styled";
import {HamburgerButton} from "./HamburgerButton";
import {useSidebar} from "./SidebarContext";
import {SidebarButton} from "./sidebar.interfaces";
import {Link} from "react-router-dom";
import {ConsusTheme} from "../../styles/theme.interface";
import {Text} from "../text/Text";
import {Icon} from "../icon/Icon";
import {icons} from "../icon/icons";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  background-color: ${({theme}: any) => theme.colors.sidebar.background.normal};
  padding: ${({theme}: any) => theme.spacing.xs}px;
  padding-right: ${({theme}: any) => theme.spacing.xs + theme.spacing.sm}px;
  position: fixed;
  width: fill-available;
  z-index: 20;
`

const Dummy = styled.div`
  height: 60px;
`

export interface TopSidebarProps {
    isLoggedIn?: boolean;
    topButtons?: SidebarButton[];
    signInText?: string;
    signInLink?: string;
    signUpText?: string;
    signUpLink?: string;
    logoutText?: string;
    logoutLink?: string;
    [props: string]: any;
}

const textColor = (theme: ConsusTheme) => theme.colors.bar.text.normal
const textHover = (theme: ConsusTheme) => theme.colors.bar.text.hover
const backgroundHover = (theme: ConsusTheme) => theme.colors.bar.background.hover
const backgroundPressed = (theme: ConsusTheme) => theme.colors.bar.background.pressed

const BarLink = styled(Link)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  text-decoration: none;
  padding: ${({theme}: any) => theme.spacing.sm}px;
  border: 1px solid ${({theme}: any) => textColor(theme)};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  
  .link-label {
    color: ${({theme}: any) => textColor(theme)};
  }

  .link-icon {
    path {
      fill: ${({theme}: any) => textColor(theme)};
    }
  }

  &:active {
    background-color: ${({theme}: any) => backgroundPressed(theme)};
  }

  &:hover {
    background-color: ${({theme}: any) => backgroundHover(theme)};
    border-color: ${({theme}: any) => backgroundHover(theme)};

    .link-label {
      color: ${({theme}: any) => textHover(theme)};
    }

    .link-icon {
      path {
        fill: ${({theme}: any) => textHover(theme)};
      }
    }
  }
`

const ButtonsContainer = styled.div`
  margin-left: auto;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
`

export const TopSidebar = ({
                               topButtons,
                               isLoggedIn = false,
                               signInText = 'Acceder',
                               signUpText = 'Registrarse',
                               logoutText = 'Salir',
                               signInLink = '/sign-in',
                               signUpLink = '/sign-up',
                               logoutLink = '/logout',
    ...props
                           }: TopSidebarProps) => {
    const theme = useTheme();
    const {open} = useSidebar();

    topButtons = topButtons || (!isLoggedIn ? [
        {
            id: 'signIn',
            label: signInText || 'Acceder',
            to: signInLink,
            icon: icons.user,
        },
        {
            id: 'signUp',
            label: signUpText || 'Registrarse',
            to: signUpLink,
            icon: icons.signUp,
        },
    ] : [
        {
            id: 'logout',
            label: logoutText || 'Salir',
            to: logoutLink,
            icon: icons.logout,
        },
    ]);

    return (<div {...props}>
        <Container theme={theme}>
            <HamburgerButton onClick={open}/>
            <ButtonsContainer theme={theme}>
                {
                    topButtons.map((button) =>
                        <BarLink to={button.to} key={button.id} theme={theme}>
                            <Icon icon={button.icon} width={16} height={16} className={'link-icon'} theme={theme}/>
                            <Text size={'xs'} theme={theme} className={'link-label'}>
                                {button.label}
                            </Text>
                        </BarLink>)
                }
            </ButtonsContainer>
        </Container>
        <Dummy/>
    </div>)
};
