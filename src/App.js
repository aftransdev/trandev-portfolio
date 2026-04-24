import React from "react";
import "./App.scss";
import {BrowserRouter} from "react-router-dom";
import Main from "./containers/Main";
import {I18nProvider} from "./contexts/I18nContext";

function App() {
  return (
    <BrowserRouter>
      <I18nProvider>
        <div>
          <Main />
        </div>
      </I18nProvider>
    </BrowserRouter>
  );
}

export default App;
