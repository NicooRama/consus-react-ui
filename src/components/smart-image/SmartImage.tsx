import { useState } from 'react';

import styled from 'styled-components';
import PlaceholderImage from './imagePlaceholder.svg';

const Container = styled.div`
`

interface Dimensions {
    width: string | number;
    height: string | number;
}

const Placeholder = styled.img<{ width?: string | number, height?: string | number }>`
    display: flex;
    width: ${({ width }) => width || 125}px;
    height: ${({ height }) => height || 125}px;
    filter: opacity(0.3);
    transform: scale(0.7);
    object-fit: contain;
`;

const Image = styled.img<{ width?: string | number, height?: string | number }>`
    display: flex;
    width: ${({ width }) => width || 125}px;
    height: ${({ height }) => height || 125}px;
    object-fit: scale-down;
`;

export interface SmartImageProps {
    placeholderImage?: any;
    dimensions?: Dimensions;
    "data-testid"?: string;
    [key: string]: any;
}

export const SmartImage = ({ placeholderImage = PlaceholderImage, dimensions,  ...props }: SmartImageProps) => {
    const [imgError, setImgError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const dataTestId = props['data-testid'] || 'smart-image';
    delete props['data-testid'];

    const handleError = () => {
        setImgError(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 200);
    };

    const handleLoad = () => {
        setIsLoading(false);
    };

    if (imgError || isLoading) {
        return <Placeholder src={placeholderImage}
            width={dimensions?.width}
            height={dimensions?.height} 
            data-testid={dataTestId}
            {...props} />;
    }


    return (<Container data-testid={dataTestId}
        {...props}>
        <Image width={dimensions?.width}
            height={dimensions?.height}
            onError={handleError}
            onLoad={handleLoad}
            {...props} />
    </Container>)
};
