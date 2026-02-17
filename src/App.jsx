

import Header from "./Components/Header/Header.jsx";
import Menu from "./Components/Menu/Menu.jsx";
import Main from "./Components/Main/Main.jsx";
import {SearchProvider} from "./Components/UseSearch.jsx";

function App() {


  return (
    <>
      <SearchProvider>
        <Header ></Header>
        <Menu></Menu>
        <Main></Main>
      </SearchProvider>


    </>
  )
}

export default App
