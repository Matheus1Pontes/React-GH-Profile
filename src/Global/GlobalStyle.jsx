import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
   :root {
      /* default page colors */
      --page: ${({ $dark }) => ($dark ? '#111827' : '#f8fafc')};
      /* --card: ${({ $dark }) => ($dark ? '#1f2937' : '#ffffff')}; */
      --text: ${({ $dark }) => ($dark ? '#f9fafb' : '#222222')};
      --border: ${({ $dark }) => ($dark ? '#4b5563' : '#dddddd')};  
   }


     body {
         margin: 0;
         color: var(--text);
         background: var(--page);
         /* makes cards lighter than the current page color */
         --card: oklch(from var(--page) calc(1.25 * l) c h);
     }

     label[for="base-color-input"] {
      /* uses the same colors as the repo cards */
      background: var(--card);
      color: var(--text);
      padding: .7em 1em;
      border-radius: 1em;
      display: flex;
      align-items: center;
      gap: 1em;
      margin: 1.5rem 2rem 0 auto;
      width: fit-content;
      border: 1px solid var(--border);
      }

      #base-color-input {
         /* removes the input's default border and background */
         width: 2em;
         height: 2em;
         background: none;
         border: none;
      }
`;

export default GlobalStyle;
