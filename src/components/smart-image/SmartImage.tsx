import { useEffect, useState } from 'react';

import styled from 'styled-components';
import { PlaceholderImage } from './PlaceholderImage';

const Container = styled.div`
`

interface Dimensions {
    width: string | number;
    height: string | number;
}

const defaultDimensions = {
    width: 125,
    height: 125
}

const StyledPlaceholderImage = styled(PlaceholderImage) <{ width?: string | number, height?: string | number }>`
    display: flex;
    width: ${({ width }) => width || defaultDimensions.width}px;
    height: ${({ height }) => height || defaultDimensions.height}px;
    filter: opacity(0.3);
    transform: scale(0.7);
    object-fit: contain;
`;

const Image = styled.img<{ width?: string | number, height?: string | number }>`
    display: flex;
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
    const [isLoading, setIsLoading] = useState(true);
    const dataTestId = props['data-testid'] || 'smart-image';
    delete props['data-testid'];

    useEffect(() => {
        setImgError(false);
        setIsLoading(true);
    }, [props.src]);

    const handleError = () => {
        setImgError(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 200);
    };

    const handleLoad = () => {
        setIsLoading(false);
    };

    const ImageComponent = <Image width={dimensions?.width}
        height={dimensions?.height}
        onError={handleError}
        onLoad={handleLoad}
        {...props} />

    if (imgError || isLoading || !props.src) {
        return <Placeholder
            width={dimensions?.width || defaultDimensions.width}
            height={dimensions?.height || defaultDimensions.height}
            data-testid={dataTestId}
            {...props}
        />;
    }


    return (<Container data-testid={dataTestId}
        {...props}>
        {ImageComponent}
    </Container>)
};
