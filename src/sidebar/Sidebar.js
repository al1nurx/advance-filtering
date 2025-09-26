import "./Sidebar.css";
import { GiShoppingCart } from "react-icons/gi";
import Category from "./category/Category";
import Price from "./price/Price";
import Colors from "./colors/Colors";

const SideBar = () => {
  return (
    <>
      <section class="sidebar">
        <div class="logo-container">
          <GiShoppingCart className="sidebar-icon" />
        </div>

        <Category />
        <Price />
        <Colors />
      </section>
    </>
  );
};

export default SideBar;
