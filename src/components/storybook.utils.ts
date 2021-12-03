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
