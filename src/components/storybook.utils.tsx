import { BrowserRouter } from "react-router-dom";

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
            disable: true,
        },
    },
    theme: {
        table: {
            disable: true,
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
