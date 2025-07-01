import React from "react";
import { Loader } from "../loader/Loader";
import styled from "styled-components";

const StyledLoader = styled(Loader)`
	width: auto !important;
`

export const TableLoader = ({ height }: { height: number }) => {
	return (
		<tr data-testid={"tableLoader"}>
			<td colSpan={100} style={{ height: height > 0 ? height : undefined }}>
				<StyledLoader center={true} />
			</td>
		</tr>
	);
};
