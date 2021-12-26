import React from "react";
import { Typographic, TypographicPropTypes } from "../Typographic";
export const Body = React.memo((props) => Typographic(Object.assign({ tag: "p", variant: "body" }, props)));
Body.propTypes = Object.assign({}, TypographicPropTypes);
//# sourceMappingURL=Body.js.map