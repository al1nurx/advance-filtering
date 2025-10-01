import "./Sidebar.css";
// import { GiShoppingCart } from "react-icons/gi";
import Category from "./category/Category";
import Price from "./price/Price";
import Colors from "./colors/Colors";

const SideBar = ({ handleChange }) => {
  return (
    <>
      <section className="sidebar">
        <div className="logo-container">
          {/* <GiShoppingCart className="sidebar-icon" /> */}
        </div>

        <Category handleChange={handleChange} />
        <Price handleChange={handleChange} />
        <Colors handleChange={handleChange} />
      </section>
    </>
  );
};

export default SideBar;
