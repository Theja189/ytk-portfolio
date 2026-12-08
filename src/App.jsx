import { useCallback, useState } from "react";
import Loader from "./components/Loader/Loader";
import MainPage from "./pages/MainPage";

function App() {
  const [showMainPage, setShowMainPage] = useState(false);
  const handleLoaderComplete = useCallback(() => setShowMainPage(true), []);

  return showMainPage ? (
    <MainPage />
  ) : (
    <Loader onComplete={handleLoaderComplete} duration={1} />
  );
}

export default App;
