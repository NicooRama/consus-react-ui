/** Arguments passed to an options-slider `render` callback for each option. */
export type OptionsSliderRender<T = unknown> = {
  option: T
  active: boolean
  onClick: () => void
}
