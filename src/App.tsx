import { ThemeProvider } from "styled-components";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import { GlobalStyle } from "./style/global";
import { dark, light } from "./style/theme";

function App() {
  return (
    <ThemeProvider theme={dark}>
      <Layout>
        <GlobalStyle themeName="dark" />
        <Home />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
