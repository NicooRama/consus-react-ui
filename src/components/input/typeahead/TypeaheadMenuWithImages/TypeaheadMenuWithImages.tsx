import { Menu, MenuItem, type MenuProps } from "react-bootstrap-typeahead";
import styled from "styled-components";
import { Text } from '../../../text/Text';
import { SmartImage } from '../../../smart-image/SmartImage';

/** An option record. Must carry the id/image/text keys referenced by the props below. */
export type TypeaheadImageOption = Record<string, unknown>;

export interface TypeaheadMenuWithImagesProps<T extends TypeaheadImageOption = TypeaheadImageOption>
    extends Omit<MenuProps, 'results'> {
    /** The filtered option records to render (the first arg of `renderMenu`). */
    results: T[];
    /** Key on each option holding the image URL. */
    imageProp: keyof T & string;
    /** Key on each option holding the display text. */
    textProp: keyof T & string;
    /** Key on each option holding the unique id (used as the React key). Defaults to `_id`. */
    idProp?: keyof T & string;
    /** Layout of the menu. Defaults to `list`. */
    layout?: 'list' | 'grid';
}

const TypeaheadItemContent = styled.div`
    display: grid;
    grid-template-columns: auto 1fr;
    gap: ${({ theme }) => theme.spacing.sm}px;
    align-items: center;
`;

const MenuContainer = styled.div<{ layout: 'list' | 'grid' }>`
    div.rbt-menu {
        display: ${({ layout }) => layout === 'grid' ? 'grid' : 'block'} !important;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: ${({ theme }) => theme.spacing.sm}px;
    }
`

const StyledSmartImage = styled(SmartImage)`
    border-radius: 4px;

    img {
        border-radius: 4px;
    }
`


export const TypeaheadMenuWithImages = <T extends TypeaheadImageOption = TypeaheadImageOption>({
    results,
    imageProp,
    idProp = '_id',
    layout = 'list',
    textProp,
    ...props
}: TypeaheadMenuWithImagesProps<T>) => {

    return (
        <MenuContainer layout={layout}>
            <Menu {...props}>
                {results.map((result, index) => (
                    <MenuItem
                        key={String(result[idProp])}
                        option={result}
                        position={index}
                    >
                        <TypeaheadItemContent>
                            <StyledSmartImage src={String(result[imageProp] ?? '')} alt={String(result[textProp] ?? '')} dimensions={{
                                width: 40,
                                height: 40,
                            }} />
                            <Text size='sm'>{String(result[textProp] ?? '')}</Text>
                        </TypeaheadItemContent>
                    </MenuItem>
                ))}
            </Menu>
        </MenuContainer>
    );
}
