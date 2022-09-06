import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import {mobileMediaQuery} from '../../styles/common';
import {Card} from '../card/Card';
import {Text} from '../text/Text';

/** @jsxImportSource @emotion/react */

const StyledCard = styled(Card)`
  &.select-entity-card {
    display: flex;
    height: 200px;

    ${mobileMediaQuery} {
      height: fill-available;
    }    
  }

  .select-description {
    margin: auto
  }
`

const styles = () => ({
    '&.select-entity-card': {
        display: 'flex',
        height: 200,
        [mobileMediaQuery]: {
            height: 'fill-available',
        }
    },

    '.select-description': {
        margin: 'auto'
    }
});

export interface SelectEntityCardProps {
    text: string;
    className?: string;
}

export const SelectEntityCard = ({className = "", text}: SelectEntityCardProps) => {
    return (<StyledCard className={`select-entity-card ${className}`}>
        <Text size={'md'} className={'select-description'} color={'fade'}>
            {text}
        </Text>
    </StyledCard>)
};

SelectEntityCard.propTypes = {
    text: PropTypes.string.isRequired,
    className: PropTypes.string,
};
