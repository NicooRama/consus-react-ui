import React from "react";
import {TypographicProps, Typographic, TypographicPropTypes} from "../Typographic";

export const Body: any = React.memo((props: TypographicProps) => Typographic({
    tag: "p",
    variant: "body",
    ...props
}));

Body.propTypes = {...TypographicPropTypes};
