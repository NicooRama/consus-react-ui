import { useEffect, useState } from 'react';

import styled from 'styled-components';
import { PlaceholderImage } from './PlaceholderImage';


interface Dimensions {
    width: string | number;
    height: string | number;
}

const defaultDimensions = {
    width: 125,
    height: 125
}

const Container = styled.div<{ width?: string | number, height?: string | number }>`
    display: flex;
    width: ${({ width }) => width || defaultDimensions.width}px;
    height: ${({ height }) => height || defaultDimensions.height}px;

    img:after {  
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: #fff;
        font-family: 'Helvetica';
        font-weight: 300;
        line-height: 2;  
        text-align: center;
        content: attr(alt);
    }
`

const StyledPlaceholderImage = styled(PlaceholderImage) <{ width?: string | number, height?: string | number }>`
    display: flex;
    width: ${({ width }) => width || defaultDimensions.width}px;
    height: ${({ height }) => height || defaultDimensions.height}px;
    filter: opacity(0.3);
    transform: scale(0.7);
    object-fit: contain;
`;

const Image = styled.img<{ width?: string | number, height?: string | number }>`
    width: ${({ width }) => width || defaultDimensions.width}px;
    height: ${({ height }) => height || defaultDimensions.height}px;
    object-fit: scale-down;
`;

export interface SmartImageProps {
    placeholderImage?: any;
    dimensions?: Dimensions;
    "data-testid"?: string;
    [key: string]: any;
}

export const SmartImage = ({ placeholder: Placeholder = StyledPlaceholderImage, dimensions, ...props }: SmartImageProps) => {
    const [imgError, setImgError] = useState(false);
    const dataTestId = props['data-testid'] || 'smart-image';
    delete props['data-testid'];

    useEffect(() => {
        setImgError(false);
    }, [props.src]);

    const handleError = () => {
        setImgError(true);
    };

    if (imgError || !props.src) {
        return <Placeholder
            width={dimensions?.width || defaultDimensions.width}
            height={dimensions?.height || defaultDimensions.height}
            data-testid={dataTestId}
            {...props}
        />;
    }

    return (<Container data-testid={dataTestId}
        width={dimensions?.width}
        height={dimensions?.height}
        {...props}>
        <Image width={dimensions?.width}
            height={dimensions?.height}
            onError={handleError}
            {...props} />
    </Container>)
};
