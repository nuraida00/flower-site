import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import i18n from "./locales/next.js";
import { ToastContainer } from "react-bootstrap";
import { I18nextProvider } from "react-i18next";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <ToastContainer />
        <App />
      </I18nextProvider>
    </Provider>
  </StrictMode>
);
 