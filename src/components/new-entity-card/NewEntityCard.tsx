import styled from "@emotion/styled";
import {Card} from "../card/Card";
import {PlusButton} from "../icon-button/PlusButton";
import {Text} from '../text/Text';

/** @jsxImportSource @emotion/react */

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  text-align: center;
  justify-items: center;

  p {
    color: ${({theme}: any) => theme.colors.typographic.fade};
  }

  button {
    width: fit-content;
  }
`

export interface NewEntityCardProps {
    description: string;
    onClick: () => void;
    className?: string;

    [props: string]: any;
}

export const NewEntityCard = ({description, onClick, className = "", ...props}: NewEntityCardProps) => {
    return (<Card className={className} {...props}>
        {/** @ts-ignore **/}
        <Content theme={props.theme}>
            <Text size={'sm'}> {description} </Text>
            <PlusButton circle type="button" variant={'secondary'} onClick={onClick}/>
        </Content>
    </Card>)
};
