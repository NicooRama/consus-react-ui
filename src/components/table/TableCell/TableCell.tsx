import React from 'react';


import styled, { css } from 'styled-components';

type Align = "left" | "center" | "right";
type VerticalAlign = "top" | "middle" | "bottom";

const Td = styled.td<{ align: Align, verticalAlign: VerticalAlign }>`
    padding: ${({ theme }: any) => theme.spacing.sm}px;
    border-bottom: 1px solid ${({ theme }: any) => theme.colors.border};
    vertical-align: ${({ verticalAlign }) => verticalAlign};
    text-align: ${({ align }) => align};
    ${({ align }: any) => {
        if (align === "center") {
            return css`
                * {
			        justify-self: center;
		        }`;
            }
        }
    }
`

export interface TableCellProps {
    children: React.ReactNode;
    align?: Align;
    verticalAlign?: VerticalAlign;
    className?: string;
}

export const TableCell = ({ align = 'left', verticalAlign = 'middle', children, className = '', ...props }: TableCellProps) => {
    return (
        <Td align={align} verticalAlign={verticalAlign} className={className} {...props}>
            {children}
        </Td>
    )
};
