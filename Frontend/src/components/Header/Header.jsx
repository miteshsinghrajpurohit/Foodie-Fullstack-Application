import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="circle-container">
        <div className="circle-background"></div>
      </div>
      <img
        src="./—Pngtree—italian pizza pixelated food_13229934.png"
        alt="salad"
        className="salad"
      />

      <div className="header-contents">
        <div>
          <h2>Order your favourite food here</h2>
          <p>
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary experties . Our
            mission is to satisfy your cravings and elevate your dining
            experience, one delicious meal at a time.
          </p>
        </div>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
