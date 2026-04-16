import React from "react";
import Info from "./Info";
import Stats from "./Stats";
import { FaStar } from "react-icons/fa";
import { FiBookmark } from "react-icons/fi";
import { FiShare } from "react-icons/fi";

function Card() {
  return (
    <div className="Parent">
      <div className="card_upperPortion">
        <img
          src="https://i.pinimg.com/1200x/03/54/a3/0354a313ded0f00c9a621aee6ca87951.jpg"
          alt=""
        />
        <h2>Aman</h2>
        <h5>Product Designer</h5>
        <div className="card_upperPortion-info_container">
          <Info detail="Figma" />
          <Info detail="UX designer" />
        </div>
      </div>
      <div className="card_middlePortion">
        <Stats label="Rating" icon={<FaStar />} value="4.5" />
        <Stats label="Earned" value="$15K+" />
        <Stats label="Rate" value="$80/hr" />
      </div>
      <div className="card_lowerPortion">
        <Info detail="Get in touch" />
        <div className="card-lowerPortion_bookmarkBtn">
          <FiBookmark />{" "}
        </div>
      </div>
    </div>
  );
}

export default Card;
