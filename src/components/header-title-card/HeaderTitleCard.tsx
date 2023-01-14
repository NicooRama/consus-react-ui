import PropTypes from 'prop-types';

/** @jsxImportSource @emotion/react */

import {Badge} from "../badge/Badge";
import {faEdit} from "@fortawesome/free-regular-svg-icons";
import {EditButton} from '../icon-button/EditButton';
import {Text} from '../text/Text';
import styled from '@emotion/styled';
import { useTheme } from '@emotion/react';

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  margin-bottom: ${({theme}: any) => theme.spacing.xxs}px;
  
  .active-badge {
    margin-left: auto;
  }
`

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

export interface HeaderTitleCardProps {
    text: string;
    active: boolean;
    showEditButton?: boolean;
    showBadge?: boolean;
    onEditClick: () => void;
    className?: string;
    [props: string]: any;
}

export const HeaderTitleCard = ({
                                    text,
                                    active,
                                    showEditButton = true,
                                    showBadge = true,
                                    onEditClick,
                                    className = "",
    ...props
                                }: HeaderTitleCardProps) => {
    const theme = useTheme();

    // @ts-ignore
    return (<Container theme={theme} className={className} {...props}>
        <TitleContainer theme={theme}>
            <Text size={'lg'} tag={'h1'} weight="semiBold">
                {text}
            </Text>
            {
                showEditButton && <EditButton
                    circle
                    mini
                    icon={faEdit}
                    onClick={onEditClick}
                    variant="secondary"
                />
            }
        </TitleContainer>
        {
            showBadge && <Badge className={'active-badge'} color={active ? 'success.dark' : 'error.normal'}>
                {active ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
        }
    </Container>)
};

HeaderTitleCard.propTypes = {
    text: PropTypes.string.isRequired,
    active: PropTypes.bool,
    showEditButton: PropTypes.bool,
    showBadge: PropTypes.bool,
    onEditClick: PropTypes.func,
    className: PropTypes.string,
};
