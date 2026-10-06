/**
 * @consus/react-ui — public entry point.
 *
 * Every symbol a consumer can use is re-exported here. Types are exported with
 * `export type` so `verbatimModuleSyntax` keeps them out of the runtime bundle
 * while remaining fully visible to IDEs and AI assistants.
 *
 * The styled-components `DefaultTheme` augmentation lives in `theme.interface.ts`,
 * which is re-exported just below — so it is always pulled into a consumer's type
 * graph and the typed theme "just works".
 */

/* ------------------------------------------------------------------ Theme & styles */
export { ConsusGlobalStyles } from './styles/ConsusGlobalStyles'

/* ------------------------------------------------------------------------ Theming v5
 * Modo de color y lectura de tokens. Ver `docs/ds-2026/03-theming-consumers.md`. */
export { useColorScheme, colorSchemeBootstrapScript } from './theming/useColorScheme'
export type { ColorScheme } from './theming/useColorScheme'
export { resolveToken, useTokenValue } from './theming/resolveToken'
export { shade, tint, alpha } from './styles/color.utils'
/**
 * @deprecated Los estilos base viajan en `@consus/react-ui/styles.css` desde v5.
 * Se mantiene como no-op para no romper imports existentes; se elimina en v6.
 */
export const globalStyles = (): null => null
export { mobileMediaQuery } from './styles/common'
export { cssHorizontalScroll, cssScrollBar, discreetScrollBar, swiperScrollBar } from './styles/css.utils'
export type { ScrollBarOptions } from './styles/css.utils'

/* --------------------------------------------------------------- Shared utilities */
export type {
  ConsusIntent,
  Spacing as SpacingType,
  Size,
  Weight,
  ConsusRender,
  ComparatorFn,
} from './utils/types'

/* Mapas de clase por intent, para componer variantes en código del consumidor. */
export {
  INTENT_SOLID,
  INTENT_SOFT,
  INTENT_FG,
  INTENT_BORDER,
  INTENT_BG,
} from './styles/intent'
export type { CommonStyleProps, ContainerStyleProps } from './styles/css/css.interface'
export { scrollToTop } from './utils/window.utils'
export { queryParamsObjectToString, getUpdatedQueryParams } from './utils/router.utils'
export { createToastNotifier } from './utils/notifier/ToastNotifier'
export type { Notifier } from './utils/notifier/notifier.interface'

/* ------------------------------------------------------------------------- Hooks */
export { useToggle } from './hooks/useToggle'
export type { ToggleControls } from './hooks/useToggle'
export { useDebounce } from './hooks/useDebounce'
export { useLoadingState } from './hooks/useLoadingState'
export type { SetLoadingData } from './hooks/useLoadingState'
export { useFocus } from './hooks/useFocus'
export { useOriginalDimensions } from './hooks/useOriginalDimensions'
export { useIsMobile } from './hooks/useIsMobile'
export { useRemoveElementHandler } from './hooks/useRemoveElementHandler'
export { useLoadingOnRemove } from './hooks/useLoadingOnRemove'
export { useSelectOption } from './hooks/useSelectOption'
export { useSelectOptions } from './hooks/useSelectOptions'
export { useSingleValueFilter } from './hooks/filter.hooks'
export { useQueryParams, useQueryParamValue, useQueryParamArrayValue } from './hooks/router.hooks'

/* -------------------------------------------------------------- Buttons & actions */
export { Button } from './components/button/Button'
export type {
  ButtonProps,
  ButtonVariant,
  ButtonVariantModern,
  LegacyButtonVariant,
  ButtonIntent,
  ButtonSize,
} from './components/button/Button'
export { LinkButton } from './components/link-button/LinkButton'
export type { LinkButtonProps } from './components/link-button/LinkButton'
export { ButtonWrapper } from './components/button-wrapper/ButtonWrapper'
export type { ButtonWrapperProps } from './components/button-wrapper/ButtonWrapper'
export { ButtonTabs } from './components/button-tabs/ButtonTabs'
export { IconButton } from './components/icon-button/IconButton'
export type { IconButtonProps, CustomIconButtonProps } from './components/icon-button/IconButton'
export { ToggleButton } from './components/icon-button/ToggleButton'
export { EditButton } from './components/icon-button/EditButton'
export { TrashButton } from './components/icon-button/TrashButton'
export { PlusButton } from './components/icon-button/PlusButton'
export { MinusButton } from './components/icon-button/MinusButton'
export { ButtonsPanel } from './components/buttons-panel/ButtonsPanel'
export { ButtonsPanelSkeleton } from './components/buttons-panel/buttons-panel-skeleton/ButtonsPanelSkeleton'

/* ------------------------------------------------------- Layout, cards & containers */
export { Card, CardSection } from './components/card/Card'
export type {
  CardProps,
  CardSectionProps,
  CardElevation,
  CardPadding,
  CardRadius,
  CardDirection,
  CardSectionTone,
  CardSectionDivider,
} from './components/card/Card'
export { Divider, VerticalDivider, HorizontalDivider } from './components/divider/Divider'
export type { DividerOrientation } from './components/divider/Divider'
export { Spacing } from './components/spacing/Spacing'
export type { SpacingProps } from './components/spacing/Spacing'
export { FormFrame } from './components/form-frame/FormFrame'
export { VideoFrame } from './components/video-frame/VideoFrame'
export { InfoCard } from './components/info-card/InfoCard'
export type { InfoCardProps } from './components/info-card/InfoCard'
export { EntityListCard } from './components/entity-list-card/EntityListCard'
export { NewEntityCard } from './components/new-entity-card/NewEntityCard'
export type {
  NewEntityCardProps,
  NewEntityCardLayout,
} from './components/new-entity-card/NewEntityCard'
export { ListCard } from './components/list-card/ListCard'
export { SelectableCard } from './components/selectable-card/SelectableCard'
export { Breadcrumb } from './components/Breadcrumb/Breadcrumb'

/* --------------------------------------------------------------- Inputs & controls */
export { Input, InputRightIconContainer } from './components/input/Input'
export type { InputProps, InputSize, MaskFn } from './components/input/Input'
export { Select } from './components/select/Select'
export type { SelectProps } from './components/select/Select'
export { Checkbox } from './components/checkbox/Checkbox'
export type { CheckboxProps, ControlSize } from './components/checkbox/Checkbox'
export { Radio } from './components/radio/Radio'
export type { RadioProps, RadioVariant } from './components/radio/Radio'
export { RadioCard } from './components/radio/RadioCard'
export type { RadioCardProps } from './components/radio/RadioCard'
export { RadioGroup, useRadioGroup } from './components/radio/RadioGroup'
export type { RadioGroupProps } from './components/radio/RadioGroup'
export { Switch } from './components/switch/Switch'
export type { SwitchProps } from './components/switch/Switch'
export { DatePicker } from './components/date-picker/DatePicker'
export { RangeDatePicker } from './components/date-picker/RangeDatePicker'
export { Typeahead } from './components/input/typeahead/Typeahead'
export { TypeaheadMenuWithImages } from './components/input/typeahead/TypeaheadMenuWithImages/TypeaheadMenuWithImages'
export { typeaheadConfig } from './components/input/typeahead/typeahead.config'
export { parseTypeaheadNewItems, allowNew } from './components/input/typeahead/typeahead.utils'
export { RichInput } from './components/input/rich-input/RichInput'
export type { RichInputProps } from './components/input/rich-input/RichInput'

/* --------------------------------------------------------------- Text & typography */
export { Text } from './components/text/Text'
export type { TextProps, TextTag, TextColor } from './components/text/Text'
export type { TextAlign, TextLeading } from './styles/css/text.classes'
export { Heading } from './components/heading/Heading'
export type { HeadingProps, HeadingLevel } from './components/heading/Heading'
export { VisuallyHidden } from './components/visually-hidden/VisuallyHidden'
export type { VisuallyHiddenProps } from './components/visually-hidden/VisuallyHidden'
export { Description } from './components/description/Description'

/* ------------------------------------------------------------------ Media & icons */
export { Icon } from './components/icon/Icon'
export type { IconProps, IconInterface } from './components/icon/Icon'
export { icons } from './components/icon/icons'
export type { IconIndex } from './components/icon/icons'
export { fontAwesomeToIcon } from './components/icon/icon.utils'
export type { FontAwesomeIconDefinition } from './components/icon/icon.utils'
export { Image } from './components/image/Image'
export { SmartImage } from './components/smart-image/SmartImage'
export { CircleImage } from './components/circle-image/CircleImage'
export { FadeInAnimation } from './components/fade-in-animation/FadeInAnimation'
export { InteractiveCheckIcon } from './components/selectable-card/InteractiveCheckIcon/InteractiveCheckIcon'

/* ------------------------------------------------------------------ Lists & tables */
export { List } from './components/list/List'
export { ListItems } from './components/list/list-items/ListItems'
export { Table } from './components/Table/Table'
export type {
  TableProps,
  ColumnAlign,
  ColumnVerticalAlign,
  TableColumn,
  TableColumnExtras,
} from './components/Table/Table'
export { TableToolbar } from './components/Table/TableToolbar'
export type { TableToolbarProps } from './components/Table/TableToolbar'
export { useDataTable } from './components/Table/useDataTable'
export type { UseDataTableOptions } from './components/Table/useDataTable'
/* `@tanstack/react-table` es dependencia de la librería, no peer: sin este
 * re-export el consumidor no tiene cómo tipar sus columnas. */
export type { ColumnDef } from '@tanstack/react-table'
export { TableCell } from './components/Table/TableCell/TableCell'
export type {
  TableCellProps,
  TableCellAlign,
  TableCellVerticalAlign,
} from './components/Table/TableCell/TableCell'
export { TableCellHeader } from './components/Table/TableCellHeader/TableCellHeader'
export type { TableCellHeaderProps } from './components/Table/TableCellHeader/TableCellHeader'
export { SortOrder } from './components/Table/SortOrder/SortOrder'
export type { SortOrderType } from './components/Table/SortOrder/SortOrder'
export { TableLoader } from './components/Table/TableLoader'
export type { TableLoaderProps } from './components/Table/TableLoader'
export { BackofficeTable } from './components/backoffice/BackofficeTable/BackofficeTable'
export { BackofficeTableHead } from './components/backoffice/BackofficeTable/BackofficeTableHead/BackofficeTableHead'
export { BackofficeTableBody } from './components/backoffice/BackofficeTable/BackofficeTableBody/BackofficeTableBody'
export { BackofficeTagList } from './components/backoffice/BackofficeTagList/BackofficeTagList'
export { BackofficeFilterPanel, BackofficeContainer, BackofficeFooter } from './components/backoffice/backoffice.layout'

/* --------------------------------------------------------------------- Pagination */
export { PaginationBar } from './components/pagination-bar/PaginationBar'
export { ListPaginationBar } from './components/list-pagination-bar/ListPaginationBar'

/* ----------------------------------------------------------- Popovers & overlays */
export { Popover } from './components/popover/Popover'
export { PopoverContent } from './components/popover/PopoverContent'
export { ConfirmationPopoverButton } from './components/popover/ConfirmationPopoverButton'
export { PlusPopoverButtonForm } from './components/popover/PlusPopoverButtonForm'
export { WithTooltip } from './components/with-tooltip/WithTooltip'
export { ModalHeader } from './components/modal/modal-header/ModalHeader'

/* ----------------------------------------------------------------------- Feedback */
export { Loader } from './components/loader/Loader'
export { LoaderWrapper } from './components/loader-wrapper/LoaderWrapper'
export { ProgressBar } from './components/progress-bar/ProgressBar'
export { ResultMessage } from './components/result-message/ResultMessage'
export { EmptyMessageCard } from './components/empty-message-card/EmptyMessageCard'
export { ActiveIndicator } from './components/active-indicator/ActiveIndicator'
export { Badge } from './components/badge/Badge'
export type {
  BadgeProps,
  BadgeIntent,
  BadgeEmphasis,
  BadgeSize,
  BadgeShape,
} from './components/badge/Badge'
export { Dot } from './components/dot/Dot'
export type { DotProps, DotSize } from './components/dot/Dot'
export { Tag } from './components/tag/Tag'
export type { TagProps, TagIntent, TagVariant, TagSize } from './components/tag/Tag'
export { TagList } from './components/tag-list/TagList'
export { NotFound } from './components/not-found/NotFound'
export { NotFoundCard } from './components/not-found/not-found-card/NotFoundCard'
export { NotFoundPage } from './components/not-found/not-found-page/NotFoundPage'
export { ErrorPage } from './components/error-page/ErrorPage'
export { toastContainerConfig } from './components/toast/toastContainerConfig'

/* ----------------------------------------------------------------- Headers/details */

/* ------------------------------------------------------------ Sidebars & navigation
 *
 * `AppSidebar` es el shell de navegación del sistema desde v5.1. `Sidebar`,
 * `LeftSidebar` y `TopSidebar` quedan exportados y funcionando para los proyectos
 * que ya los montan, pero no reciben más trabajo: ver `docs/ds-2026/07-sidebar.md`
 * para la migración. */
export { AppSidebar } from './components/app-sidebar/AppSidebar'
export type { AppSidebarProps } from './components/app-sidebar/AppSidebar'
export { SidebarNavLink } from './components/app-sidebar/SidebarNavLink'
export type { SidebarNavLinkProps } from './components/app-sidebar/SidebarNavLink'
export { SidebarAccountPanel } from './components/app-sidebar/SidebarAccountPanel'
export type { SidebarAccountPanelProps } from './components/app-sidebar/SidebarAccountPanel'
export { DEFAULT_SIDEBAR_LABELS } from './components/app-sidebar/appSidebar.interfaces'
export type {
  SidebarNavItem,
  SidebarNavSection,
  SidebarBrand,
  SidebarAccount,
  AppSidebarLabels,
} from './components/app-sidebar/appSidebar.interfaces'
export {
  filterSections,
  findItem,
  findSectionOf,
  getInitials,
} from './components/app-sidebar/appSidebar.utils'

export {
  SidebarProvider,
  useSidebar,
  HamburgerButton,
  useActiveSidebarButton,
} from './components/sidebar'
export { NavigationPanel } from './components/navigation-panel/NavigationPanel'
export { NavigationPanelSkeleton } from './components/navigation-panel/NavigationPanelSkeleton'
export { Stepper } from './components/stepper/Stepper'
export { useSteps } from './components/stepper/useSteps'
export type { Step } from './components/stepper/step.interface'
export { GuardedRoute } from './components/guarded-route/GuardedRoute'

/* ---------------------------------------------------------------------- Collapse */
export { Collapse } from './components/collapse/Collapse'
export { If } from './components/if/If'

/* ---------------------------------------------------------------- Drag & drop */
export { DraggableCard } from './components/draggable/draggable-card/DraggableCard'
export { DroppablePanel } from './components/draggable/droppable-panel/DroppablePanel'

/* ------------------------------------------------------------------- Option sliders */

/* -------------------------------------------------------------------- API layouts */
export {
  ApiPageContainer,
  EntityCardsList,
  EntityDetails,
  entityCardsListStyles,
  entityDetailStyles,
  skeletonEntityDetailStyles,
  NewLink,
} from './components/apiList.layout'

/* ------------------------------------------------------------------------ Skeletons */
export {
  SkeletonLoader,
  SkeletonButton,
  SkeletonButtonList,
  SkeletonCardList,
  SkeletonLabel,
  SkeletonPagination,
  SkeletonCard,
  SkeletonSquareCard,
  SkeletonSquare,
  SkeletonCircleImage,
  SkeletonText,
  SkeletonInput,
  SkeletonInputWithLabel,
  CardListSkeleton,
  SkeletonRadioButtonGroup,
  SkeletonList,
  skeletonBorderAnimation,
  skeletonBackgroundLoading,
  skeletonBackgroundAnimation,
  borderSkeletonLoading,
} from './components/skeletons'

/* ------------------------------------------------- Patrones de página (2026)
 * Composiciones de layout extraídas de pantallas reales. A diferencia de los
 * atómicos de arriba, estos ya toman decisiones: cómo se sale una barra del
 * gutter, por qué todas las filas de una comparación miden lo mismo, dónde va el
 * rótulo de un número. Ver `docs/ds-2026/05-patrones.md`. */
export { PageContainer } from './components/page-container/PageContainer'
export type { PageContainerProps, PageGutter, PageRhythm } from './components/page-container/PageContainer'
export {
  PageHeaderBar,
  PageHeaderRow,
  PageHeaderTitle,
} from './components/page-header/PageHeaderBar'
export type {
  PageHeaderBarProps,
  PageHeaderRowProps,
  PageHeaderTitleProps,
  PageHeaderSticky,
  PageHeaderRowAlign,
} from './components/page-header/PageHeaderBar'
export { Overline } from './components/overline/Overline'
export type { OverlineProps } from './components/overline/Overline'
export { LabeledControl } from './components/labeled-control/LabeledControl'
export type { LabeledControlProps } from './components/labeled-control/LabeledControl'
export { AutoGrid } from './components/auto-grid/AutoGrid'
export type { AutoGridProps } from './components/auto-grid/AutoGrid'
export { StickyActionBar } from './components/sticky-action-bar/StickyActionBar'
export type { StickyActionBarProps } from './components/sticky-action-bar/StickyActionBar'
export { SegmentedControl } from './components/segmented-control/SegmentedControl'
export type {
  SegmentedControlProps,
  SegmentedOption,
  SegmentedVariant,
  SegmentedSize,
} from './components/segmented-control/SegmentedControl'
export { ToggleChip, ChipGroup } from './components/toggle-chip/ToggleChip'
export type { ToggleChipProps, ChipGroupProps, ChipEmphasis } from './components/toggle-chip/ToggleChip'
export { DateTile, DateTileGroup } from './components/date-tile/DateTile'
export type { DateTileProps, DateTileGroupProps } from './components/date-tile/DateTile'
export { SlotTile } from './components/slot-tile/SlotTile'
export type { SlotTileProps, SlotTileCaptionTone } from './components/slot-tile/SlotTile'
export { StepsProgress } from './components/steps-progress/StepsProgress'
export type { StepsProgressProps, ProgressStep } from './components/steps-progress/StepsProgress'
export { NumberedSection } from './components/numbered-section/NumberedSection'
export type { NumberedSectionProps } from './components/numbered-section/NumberedSection'
export { SummaryRow, LineItem } from './components/summary-row/SummaryRow'
export type { SummaryRowProps, SummaryRowTone, LineItemProps } from './components/summary-row/SummaryRow'
export { StatusBanner } from './components/status-banner/StatusBanner'
export type { StatusBannerProps, StatusBannerIntent } from './components/status-banner/StatusBanner'
export { ProcessSteps } from './components/process-steps/ProcessSteps'
export type { ProcessStepsProps, ProcessStep, ProcessStepStatus } from './components/process-steps/ProcessSteps'
export { StatusProgress } from './components/status-progress/StatusProgress'
export type { StatusProgressProps, StatusProgressIntent } from './components/status-progress/StatusProgress'
export { ItemRow } from './components/item-row/ItemRow'
export type { ItemRowProps } from './components/item-row/ItemRow'
export { CopyButton } from './components/copy-button/CopyButton'
export type { CopyButtonProps } from './components/copy-button/CopyButton'
export { SearchField } from './components/search-field/SearchField'
export type { SearchFieldProps } from './components/search-field/SearchField'
export { EmptyState } from './components/empty-state/EmptyState'
export type { EmptyStateProps } from './components/empty-state/EmptyState'
export { Stat } from './components/stat/Stat'
export type { StatProps } from './components/stat/Stat'
export { Meter } from './components/meter/Meter'
export type { MeterProps } from './components/meter/Meter'
export { QuantityStepper } from './components/quantity-stepper/QuantityStepper'
export type { QuantityStepperProps } from './components/quantity-stepper/QuantityStepper'
export { ComparisonCard } from './components/comparison-card/ComparisonCard'
export type { ComparisonCardProps } from './components/comparison-card/ComparisonCard'
export {
  ComparisonOptionRow,
  COMPARISON_ROW_MIN_HEIGHT,
  comparisonRowStyle,
} from './components/comparison-card/ComparisonOptionRow'
export type {
  ComparisonOptionRowProps,
  ComparisonOptionState,
} from './components/comparison-card/ComparisonOptionRow'
export {
  ComparisonCardSkeleton,
  ComparisonCardSkeletons,
} from './components/comparison-card/ComparisonCardSkeleton'
export type {
  ComparisonCardSkeletonProps,
  ComparisonCardSkeletonsProps,
} from './components/comparison-card/ComparisonCardSkeleton'

/* ======================================================================
 * v5 — piezas incorporadas desde la librería de diseño
 * ====================================================================== */

/* ------------------------------------------------------------ Formularios */
/* `Field` es el andamiaje que `Input` y `Textarea` ya usan por dentro. Se
   exporta para envolver cualquier control — `Select`, un grupo de botones —
   con el mismo label, la misma ayuda y el mismo ARIA. */
export { Field } from './components/field/Field'
export type { FieldProps, FieldControlProps } from './components/field/Field'
export { Textarea } from './components/textarea/Textarea'
export type { TextareaProps } from './components/textarea/Textarea'

/* --------------------------------------------------------------- Átomos */
export { Avatar, AvatarGroup } from './components/avatar/Avatar'
export type {
  AvatarProps,
  AvatarGroupProps,
  AvatarSize,
  AvatarStatus,
} from './components/avatar/Avatar'
export { Kbd } from './components/kbd/Kbd'
export type { KbdProps } from './components/kbd/Kbd'

/* ------------------------------------------------------------ Moléculas */
export { Tabs } from './components/tabs/Tabs'
export type { TabsProps, TabItem } from './components/tabs/Tabs'
export { Alert } from './components/alert/Alert'
export type { AlertProps, AlertIntent } from './components/alert/Alert'
export { Menu } from './components/menu/Menu'
export type { MenuProps, MenuItem } from './components/menu/Menu'
export { GroupHeader } from './components/group-header/GroupHeader'
export type { GroupHeaderProps } from './components/group-header/GroupHeader'
export { StatusChip } from './components/status-chip/StatusChip'
export type { StatusChipProps } from './components/status-chip/StatusChip'
export { ProgressRing } from './components/progress-ring/ProgressRing'
export type { ProgressRingProps, ProgressRingSize, ProgressRingIntent } from './components/progress-ring/ProgressRing'
export { ContextSwitcher } from './components/context-switcher/ContextSwitcher'
export type { ContextSwitcherProps } from './components/context-switcher/ContextSwitcher'
export { FacetProgressItem } from './components/facet-progress-item/FacetProgressItem'
export type { FacetProgressItemProps } from './components/facet-progress-item/FacetProgressItem'
export { SelectableRow } from './components/selectable-row/SelectableRow'
export type { SelectableRowProps, SelectableRowSize } from './components/selectable-row/SelectableRow'

/* ----------------------------------------------------------- Organismos */
export { EntryCard } from './components/entry-card/EntryCard'
export type { EntryCardProps, EntryDetailRow } from './components/entry-card/EntryCard'
export { Timeline } from './components/timeline/Timeline'
export type { TimelineProps, TimelineEvent } from './components/timeline/Timeline'
export { CommandPalette } from './components/command-palette/CommandPalette'
export type { CommandPaletteProps, Command } from './components/command-palette/CommandPalette'

/* ------------------------------------------------------------- Overlays */
/* Los tres son un `<dialog>` + `showModal()`. Ver `overlay/useModalDialog`. */
export { Modal } from './components/modal/Modal'
export type { ModalProps, ModalSize } from './components/modal/Modal'
export { Drawer } from './components/drawer/Drawer'
export type { DrawerProps, DrawerSide } from './components/drawer/Drawer'
export { BottomSheet } from './components/bottom-sheet/BottomSheet'
export type { BottomSheetProps } from './components/bottom-sheet/BottomSheet'
export { CloseButton } from './components/overlay/CloseButton'
export type { CloseButtonProps } from './components/overlay/CloseButton'
export { useModalDialog } from './components/overlay/useModalDialog'
export type { UseModalDialogOptions } from './components/overlay/useModalDialog'

/* ----------------------------------------------------------------- Móvil */
export { MobileNavBar } from './components/mobile-nav-bar/MobileNavBar'
export type { MobileNavBarProps, MobileNavItem } from './components/mobile-nav-bar/MobileNavBar'
export { Fab } from './components/fab/Fab'
export type { FabProps } from './components/fab/Fab'
export { SwipeAction } from './components/swipe-action/SwipeAction'
export type { SwipeActionProps } from './components/swipe-action/SwipeAction'
export { PullToRefresh } from './components/pull-to-refresh/PullToRefresh'
export type { PullToRefreshProps, PullState } from './components/pull-to-refresh/PullToRefresh'
