import SideBar from "./sidebar/Sidebar";
import Navigation from "./navigation/Navigation";
import Products from "./products/Products";
import Recommended from "./recommended/Recommended";
import "./index.css";

function App() {
  return (
    <>
      <SideBar />
      <Navigation />
      <Recommended />
      <Products />
    </>
  );
}

export default App;
