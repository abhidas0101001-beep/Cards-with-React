import React from "react";
import Info from "./Info";
import Stats from "./Stats";
import { FaStar } from "react-icons/fa";
import { FiBookmark } from "react-icons/fi";
import { FiShare } from "react-icons/fi";

function Card(props) {
  return (
    <div className="Parent">
      <div className="card_upperPortion">
        <img src={props.img} alt="" />
        <h2>{props.name}</h2>
        <h5>{props.role}</h5>
        <div className="card_upperPortion-info_container">
          <Info detail={props.tag1} />
          <Info detail={props.tag2} />
        </div>
      </div>
      <div className="card_middlePortion">
        <Stats label="Rating" icon={<FaStar />} value={props.rating} />
        <Stats label="Earned" value={props.earned} />
        <Stats label="Rate" value={props.rate} />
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
