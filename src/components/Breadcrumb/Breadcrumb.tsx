import { Fragment, type ComponentProps } from "react";
import { FlexContainer } from "../CssComponents/FlexContainer/FlexContainer";
import { Text } from "../text/Text";
import { Icon } from "../icon/Icon";
import { fontAwesomeToIcon } from "../icon/icon.utils";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { cx } from "../../utils/cx";


/**
 * Enlace de la miga de pan.
 *
 * El subrayado solo al hover era la única señal de que es un enlace, y
 * desaparece para quien navega por teclado: ahora también aparece con foco.
 */
const StyledLink = ({ className = '', ...props }: ComponentProps<typeof Link>) => (
  <Link
    className={cx(
      'text-brand-fg no-underline hover:underline focus-visible:underline',
      className,
    )}
    {...props}
  />
)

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
                            <Icon icon={fontAwesomeToIcon(faChevronRight)} width={10} height={10} intent='neutral'/>
                        </Fragment>
                    ))
                }
            </FlexContainer>
            {showTitle && <Text size={'lg'} weight={'semiBold'}>{title}</Text>}
        </FlexContainer>
    )
}
