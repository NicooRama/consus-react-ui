import styled from "@emotion/styled";
import { BrowserRouter } from "react-router-dom";
import {Divider} from "./divider/Divider";

export const parseArgs = (args: any) => {
    const parsed: any = {...args};
    delete parsed.abortSignal
    delete parsed.applyLoaders
    delete parsed.canvasElement
    delete parsed.component
    delete parsed.componentId
    delete parsed.initialArgs
    delete parsed.originalStoryFn
    delete parsed.playFunction
    delete parsed.subcomponents
    delete parsed.unboundStoryFn
    delete parsed.undecoratedStoryFn
    return parsed;
}

export const routerDecorator = (Story: any) => (
    <BrowserRouter>
        <Story />
    </BrowserRouter>
)

function range(start: number, end: number) {
    return Array(end - start + 1).fill("").map((_, idx) => start + idx)
}

export const makeControlForRender = (item: any, key: string) => (
    {
        options: Object.keys(item),
        defaultValue: key,
        control: { type: 'select' },
    }
)

export const styledComponentDecorator = (Story) => <Story />;
export const disableDummyArgTypes = {
    as: {
        table: {
                    table: {
            disable: true,
        },
        },
    },
    theme: {
        table: {
                    table: {
            disable: true,
        },
        },
    },
};

export const makeControlForObjectArray = (
    items: any[],
    key: string,
    type = 'select',
    defaultValue: any = null,
) => {
    return {
        options: range(0, items.length -1),
        mapping: items,
        control: {
            type,
            labels: items.reduce((acumm, value, index) => {
                acumm[index] = value[key];
                return acumm;
            }, {}),
        },
        defaultValue,
    }
}

const VariantsContainer = styled.div`
  display: grid;
  grid-template-columns: auto auto auto;
  grid-gap: 8px;
`

const Title = styled.div`
  text-align: center;
  font-weight: 600;
  color: gray;
`;

const StyledDivider = styled(Divider)`
  margin-top: 8px;
  margin-bottom: 8px;
`

export const VariantsDisplay = ({children}: any) => (
    <div>
        <VariantsContainer>
            <Title>Primary</Title>
            <Title>Secondary</Title>
            <Title>Tertiary</Title>
        </VariantsContainer>
        <StyledDivider style={{borderWidth: 2}}/>
        <VariantsContainer>
            {children}
        </VariantsContainer>
    </div>
)

