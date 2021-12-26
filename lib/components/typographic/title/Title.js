import React from "react";
import { Typographic, TypographicPropTypes } from "../Typographic";
export const Title = React.memo((props) => Typographic(Object.assign({ tag: "h1", variant: "title" }, props)));
Title.propTypes = Object.assign({}, TypographicPropTypes);
//# sourceMappingURL=Title.js.map