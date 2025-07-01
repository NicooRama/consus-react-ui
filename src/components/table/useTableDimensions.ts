import { MutableRefObject, useEffect, useRef, useState } from "react";

export const useTableDimensions = (
	items: any[]
): { ref: MutableRefObject<any>; width: number; height: number } => {
	const ref = useRef(null);
	const [width, setWidth] = useState(0);
	const [height, setHeight] = useState(0);

	useEffect(() => {
		if (items.length === 0) {
			return;
		}
		const width = ref.current ? (ref.current as any)?.offsetWidth : 0;
		const height = ref.current ? (ref.current as any)?.offsetHeight : 0;
		if (width > 0) {
			setWidth(width);
		}
		if (height > 0) {
			setHeight(height);
		}
	}, [items]);

	return { ref, width, height };
};
