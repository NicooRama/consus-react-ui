/** Smoothly scroll the window back to the top. */
export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
