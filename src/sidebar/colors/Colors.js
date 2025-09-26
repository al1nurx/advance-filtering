import "./Colors.css";

const Colors = () => {
  return (
    <div>
      <label class="sidebar-label-container color-title">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>All
      </label>
      <label class="sidebar-label-container">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>Black
      </label>
      <label class="sidebar-label-container">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>Blue
      </label>
      <label class="sidebar-label-container">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>Red
      </label>
      <label class="sidebar-label-container">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>Green
      </label>
      <label class="sidebar-label-container">
        <input type="radio" name="test2" />
        <span className="checkmark"></span>White
      </label>
    </div>
  );
};

export default Colors;
