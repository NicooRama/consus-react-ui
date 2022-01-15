import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {ReactElement} from "react";
import {Collapse as ReactCollapse} from 'react-collapse';
import {useState} from 'react';
import {StrUtils} from "@consus/js-utils";
import {Subtitle} from '../typographic/subtitle/Subtitle';

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({});

export interface CollapseProps {
    title: string | (() => ReactElement),
    initialOpen?: boolean,
    children: any,
    className?: string,
}

export const Collapse = ({
                             title: Title,
                             children,
                             initialOpen = true,
                             className = ""
                         }: CollapseProps) => {
    const [isOpened, setOpened] = useState(initialOpen);

    return (<div css={styles} className={className}>
        {
            <div className={`collapse-title ${isOpened ? 'opened' : 'closed'}`} role={'button'} onClick={() => setOpened(!isOpened)}>
                {
                    StrUtils.isString(Title) ? <Subtitle>
                        {Title}
                    </Subtitle> : <Title/>
                }
            </div>
        }
        <ReactCollapse isOpened={isOpened}>
            {children}
        </ReactCollapse>
    </div>)
};

Collapse.propTypes = {
    title: PropTypes.node.isRequired,
    initialOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
