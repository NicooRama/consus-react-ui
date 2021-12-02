import PropTypes from 'prop-types';
/** @jsxImportSource @emotion/react */

export interface IconProps {
    icon: {viewBox: string, path: string};
    className?: string,
    width?: number;
    height?: number;
    title?: string;
}

export const Icon = ({
                         icon,
                         className = "",
                         width = 20,
                         height = 20,
                         title,
                         ...props}: IconProps) => {
    return (<svg className={className}
                 width={width}
                 height={height}
                 viewBox={icon.viewBox}
                 {...props}
    >
        <path fillRule="evenodd" clipRule="evenodd" d={icon.path} />
        <title>{title}</title>
    </svg>)
};

Icon.propTypes = {
    icon: PropTypes.shape({
        path: PropTypes.string,
        viewBox: PropTypes.string,
    }).isRequired,
    width: PropTypes.number,
    height: PropTypes.number,
    className: PropTypes.string,
    onClick: PropTypes.func,
};
