import PropTypes from 'prop-types';
import {normalizeDisplay, StrUtils} from "@consus/js-utils";
import {ConsusRender} from "../../types";

/** @jsxImportSource @emotion/react */
const styles = {};

export interface ListProps {
    items: any[],
    render?: ConsusRender,
    emptyMessage?: string | (() => string),
    className?: string,
}

export const List = ({
                         items,
                         render,
                         emptyMessage = "No hay elementos en la lista",
                         className = ""
}: ListProps) => {
    render = normalizeDisplay(render) as (item: any) => string;
    const emptyMessageRender = (StrUtils.isString(emptyMessage) ? () => emptyMessage : emptyMessage) as () => string;

    return (<div>
        {
            items.length > 0 ? <ul css={styles} className={className}>
                {items.map((item, i) => (
                    <li key={i}>{(render as (item: any) => string)(item)}</li>
                ))}
            </ul>: (emptyMessageRender)()
        }

    </div>)
};

List.propTypes = {
    items: PropTypes.array.isRequired,
    render: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    emptyMessage: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    className: PropTypes.string,
};
