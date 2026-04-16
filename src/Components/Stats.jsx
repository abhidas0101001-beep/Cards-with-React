import React from "react";

function Stats(props) {
  return (
    <div className="card_middlePortion-items_container">
      <h5>
        {props.icon} {props.value}
      </h5>
      <p>{props.label}</p>
    </div>
  );
}

export default Stats;
