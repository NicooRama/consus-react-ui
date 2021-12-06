import React from "react";
import {TypographicProps, Typographic, TypographicPropTypes} from "../Typographic";

export const Subtitle: any = React.memo((props: TypographicProps) => Typographic({
    tag: "h2",
    variant: "subtitle",
    ...props
}));

Subtitle.propTypes = {...TypographicPropTypes};
