import { HashRouter  } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRoutes from "./Routes";

function App() {
  return (
    <HashRouter >

      <Header />

      <AppRoutes />

      <Footer />

    </HashRouter >
  );
}

export default App;