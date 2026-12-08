import GitHubProvider from '../GitHub/GitHubProvider.jsx';
import GlobalStyle from '../../Global/GlobalStyle.jsx';
import Background from '../Background/Background.jsx';
/* import { useState } from 'react'; */

function App() {
  // dark mode is commented out, however, is still implemented in all the code to still work if needed
  /* const [darkMode, setDarkMode] = useState(false); */


  /*
  GlobalStyle: This will return the page's GLOBAL colors and styles
  Backgorund: This is a label that let's the user change the color of the background
  GitHubProvider: This loads and displays the user Github profile and user repositories
  */
  return (
    <>
      <GlobalStyle />

      {/* <button onClick={() => setDarkMode(current => !current)}>
        {darkMode ? 'Light mode' : 'Dark mode'}
      </button> */}

      <Background />

      <GitHubProvider />
    </> 
  );
};

export default App;