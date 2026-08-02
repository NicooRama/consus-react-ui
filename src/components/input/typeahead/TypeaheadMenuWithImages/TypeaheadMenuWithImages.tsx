import { Menu, MenuItem, type MenuProps } from "react-bootstrap-typeahead";
import { cx } from "../../../../utils/cx";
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








export const TypeaheadMenuWithImages = <T extends TypeaheadImageOption = TypeaheadImageOption>({
    results,
    imageProp,
    idProp = '_id',
    layout = 'list',
    textProp,
    ...props
}: TypeaheadMenuWithImagesProps<T>) => {

    return (
        <div className={cx(layout === 'grid' ? 'consus-typeahead-menu-grid' : 'consus-typeahead-menu-list')}>
            <Menu {...props}>
                {results.map((result, index) => (
                    <MenuItem
                        key={String(result[idProp])}
                        option={result}
                        position={index}
                    >
                        <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                            <SmartImage className="rounded-sm [&_img]:rounded-sm" src={String(result[imageProp] ?? '')} alt={String(result[textProp] ?? '')} dimensions={{
                                width: 40,
                                height: 40,
                            }} />
                            <Text size='sm'>{String(result[textProp] ?? '')}</Text>
                        </div>
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
}
