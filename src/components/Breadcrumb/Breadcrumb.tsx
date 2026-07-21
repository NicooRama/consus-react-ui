import { Fragment } from "react";
import { FlexContainer } from "../CssComponents/FlexContainer/FlexContainer";
import { Text } from "../text/Text";
import { Icon } from "../icon/Icon";
import { fontAwesomeToIcon } from "../icon/icon.utils";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import styled from "styled-components";


const StyledLink = styled(Link)`
    text-decoration: none;
    color: ${({theme}: any) => theme.colors.primary.darkest};

    &:hover {
        text-decoration: underline;
    }
`

export interface BreadcrumbProps {
    items?: { link: string, label: string }[];
    title: string;
    showTitle?: boolean;
}

export const Breadcrumb = ({items = [], title, showTitle = true}: BreadcrumbProps) => {
    return (
        <FlexContainer direction={'column'} gap={'xxs'}>
            <FlexContainer direction={'row'} gap={'xs'} align={'center'}>
                {
                    items.map(item => (
                        <Fragment key={item.label}>
                            <Text size={'xs'}>
                                <StyledLink to={item.link}>{item.label}</StyledLink>
                            </Text>
                            <Icon icon={fontAwesomeToIcon(faChevronRight)} width={10} height={10} color={'breadcrumb.iconColor'}/>
                        </Fragment>
                    ))
                }
            </FlexContainer>
            {showTitle && <Text size={'lg'} weight={'semiBold'}>{title}</Text>}
        </FlexContainer>
    )
}
