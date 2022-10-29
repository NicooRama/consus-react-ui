/** @jsxImportSource @emotion/react */
import {CustomIconButtonProps, IconButton} from "./IconButton";
import {faTrashAlt} from "@fortawesome/free-regular-svg-icons";

export const TrashButton = ({
                                children,
                                onClick,
                                className = "",
                                ...props
                            }: CustomIconButtonProps) => {
    return (<IconButton circle
                        icon={faTrashAlt}
                        variant={'secondary'}
                        color={'error.normal'}
                        onClick={onClick}
                        className={className} {...props}>{children}</IconButton>)
};
