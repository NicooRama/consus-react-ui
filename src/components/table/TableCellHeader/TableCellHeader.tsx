import React from "react";
import styled, { css } from "styled-components";
import { Text } from "../../text/Text";
import { SortOrder, SortOrderType } from "../SortOrder/SortOrder";

const Th = styled.th<{ width?: string }>`
    border-bottom: 1px solid ${({ theme }: any) => theme.colors.border};
    width: ${({ width }) => width};
`;

const ThContent = styled.div<{ align: "left" | "center" | "right" }>`
	align-items: center;
	display: flex;
	padding: ${({ theme }: any) => theme.spacing.sm}px;
	text-align: left;
    gap: ${({ theme }: any) => theme.spacing.xxs}px;

	${({ align }) => {
        if (align === "left") {
            return css`
                justify-content: flex-start;
            `;
        }
        if (align === "center") {
            return css`
                justify-content: center;
            `;
        }
        if (align === "right") {
            return css`
                justify-content: flex-end;
            `;
        }
    }}
`;

const SortContainer = styled.span`
    margin-left: ${({ theme }: any) => theme.spacing.xs}px;
`;

export interface TableCellHeaderProps {
	enableSorting?: boolean;
	focus?: boolean;
	children?: any;
	sortType?: SortOrderType;
	align?: "left" | "center" | "right";
	[props: string]: any;
}

export const TableCellHeader = ({
	children,
	enableSorting,
	sortType: sort,
	align = 'left',
	width,
	...props
}: TableCellHeaderProps) => {

	console.log(props);
	return (
		<Th data-testid={"tableCellHeader"} align={align} width={width} {...props}>
			<ThContent align={align}>
				<Text size='sm' weight='semiBold'>
					{children}
				</Text>
				{enableSorting && (
					<SortContainer>
						<SortOrder sort={sort} />
					</SortContainer>
				)}
			</ThContent>
		</Th>
	);
};
