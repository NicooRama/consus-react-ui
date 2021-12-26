import React from "react";
import { Typographic, TypographicPropTypes } from "../Typographic";
export const Subtitle = React.memo((props) => Typographic(Object.assign({ tag: "h2", variant: "subtitle" }, props)));
Subtitle.propTypes = Object.assign({}, TypographicPropTypes);
//# sourceMappingURL=Subtitle.js.map