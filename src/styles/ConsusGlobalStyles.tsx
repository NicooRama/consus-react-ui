/**
 * @deprecated No hace nada desde v5. Se mantiene para que las apps existentes
 * sigan compilando sin cambios.
 *
 * Todos los estilos globales — base del documento, y los temas de
 * `react-datepicker`, `react-bootstrap-typeahead`, `react-toastify` y
 * `react-modal` — viajan ahora en la hoja compilada:
 *
 *     import '@consus/react-ui/styles.css'
 *
 * Ese import ya era obligatorio en v5 porque los design tokens viven ahí, así
 * que no hay nada extra que hacer. Devolver `null` en vez de eliminar el export
 * mantiene la promesa de drop-in: quien tenga `<ConsusGlobalStyles />` montado
 * no necesita tocar nada.
 *
 * Se elimina en v6.
 */
export const ConsusGlobalStyles = (): null => null
