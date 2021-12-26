import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { normalizeDisplay, StrUtils } from "@consus/js-utils";
import { MeasureEnum } from "../../types";
import { LoaderWrapper } from "../loader-wrapper/LoaderWrapper";
import { ListPaginationBar } from "../pagination/ListPaginationBar";
import { useState } from "react";
const styles = (theme) => {
    const generatedStyles = {
        '.list-content': {
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
        ul: {
            listStyleType: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
        '.button-wrapper': {
            pointer: 'cursor',
            width: '100%',
            textAlign: 'inherit'
        }
    };
    Object.values(MeasureEnum).forEach((spacing) => {
        generatedStyles.ul[`&.${spacing}`] = {
            gridGap: theme.spacing[spacing]
        };
        generatedStyles['.list-content'][`&.${spacing}`] = {
            gridGap: theme.spacing[spacing]
        };
    });
    return generatedStyles;
};
export const List = ({ items = [], activeItem, onClick, render, itemSpacing = 'sm', emptyMessage = "No hay elementos en la lista", loading = false, paginated = false, className = "", paginationProps = {}, }) => {
    const [renderedItems, setRenderedItems] = useState(paginated ? items.slice(0, paginationProps.pageSize || 5) : items);
    render = normalizeDisplay(render);
    const emptyMessageRender = (StrUtils.isString(emptyMessage) ? () => emptyMessage : emptyMessage);
    function renderItem(item) {
        return render(item, activeItem === item);
    }
    const changeItems = (newItems) => setRenderedItems(newItems);
    return (_jsx("div", Object.assign({ css: styles, className: className }, { children: _jsx(LoaderWrapper, Object.assign({ loading: loading, center: true }, { children: renderedItems.length > 0 ? _jsxs("div", Object.assign({ className: `list-content ${itemSpacing}` }, { children: [_jsx("ul", Object.assign({ className: itemSpacing }, { children: renderedItems.map((item, i) => (_jsx("li", { children: !!onClick ?
                                _jsx("div", Object.assign({ role: 'button', onClick: () => onClick(item), className: 'button-wrapper' }, { children: renderItem(item) }), void 0) :
                                renderItem(item) }, i))) }), void 0), paginated && _jsx(ListPaginationBar, Object.assign({ items: items, onPageChange: changeItems }, paginationProps), void 0)] }), void 0) : (emptyMessageRender)() }), void 0) }), void 0));
};
List.propTypes = {
    items: PropTypes.array.isRequired,
    onClick: PropTypes.func.isRequired,
    activeItem: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    emptyMessage: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    itemSpacing: PropTypes.oneOf(Object.values(MeasureEnum)),
    className: PropTypes.string,
    loading: PropTypes.bool,
    paginated: PropTypes.bool,
    paginationProps: PropTypes.object,
};
//# sourceMappingURL=List.js.map