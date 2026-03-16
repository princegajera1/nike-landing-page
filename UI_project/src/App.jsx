import React from "react";
import "./App.css";

const App = () => {
  return (
    <div>
      <nav>
        <div>
          <img src="/img/brand_logo.png" alt="logo"></img>
        </div>
        <ul>
          <li href="#">MENU</li>
          <li href="#">LOCATION</li>
          <li href="#">ABOUT</li>
          <li href="#">CONTACT</li>
        </ul>
        <button>login</button>
      </nav>
      <main className="hero">
        <div className="hero-content">
          <h1>YOUR FEET DESERVE THE BEST</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad,
            aspernatur cum, quas tenetur quaerat ea non, provident deserunt
            fugit consequuntur laborum accusantium tempore magni quasi! Rerum
            facere provident corrupti delectus!
          </p>
          <div className="hero-btn">
            <button>Shop Now</button>
            <button>Category</button>
          </div>
          <div className="shoping">
            <p>also avaliable on</p>
            <div className="brnd-logo">
              <img src="/img/flipkart.png" alt="filpkart"></img>
              <img src="/img/amazon.png" alt="amazon"></img>
            </div>
          </div>
        </div>
        <div className="hero-img">
          <img src="/img/shoe_image.png" alt="main_photo"></img>
        </div>
      </main>
    </div>
  );
};

export default App;
