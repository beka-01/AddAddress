import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./page/HomePage/HomePage";
import AddAdresPage from "./page/AddAdresPage/AddAdresPage";
import AddAddressPage from "./components/AddAddressPage/AddAddressPage";
import ViewPage from "./page/ViewPage/ViewPage";
import AddDiscription from "./components/AddDiscription/AddDiscription";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add_apart_address" element={<AddAdresPage />} />
        <Route
          path="/add_description_apart/:address/:houseNum/:square"
          element={<AddDiscription />}
        />
        <Route path="/view_apart/:address/:houseNum/:square/:descr" element={<ViewPage />} />
      </Routes>
    </>
  );
}

export default App;
