import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.colors.body};
    font-family: ${({ theme }) => theme.font.family};
    color: ${({ theme }) => theme.colors.text};
  }

  /*
   * Form controls do NOT inherit font-family from the document by default — they
   * fall back to the browser's UA font. Opt them back in so Button/Input/Select/
   * Typeahead/textarea all use the theme font.
   */
  button,
  input,
  optgroup,
  select,
  textarea {
    font-family: inherit;
  }
`
