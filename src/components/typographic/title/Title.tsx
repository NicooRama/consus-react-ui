import React from "react";
import {TypographicProps, Typographic, TypographicPropTypes} from "../Typographic";

export const Title: any = React.memo((props: TypographicProps) => Typographic({
    tag: "h1",
    variant: "title",
    ...props
}));

Title.propTypes = {...TypographicPropTypes};
