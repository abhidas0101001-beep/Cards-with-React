import React from "react";

function Stats(props) {
  return (
    <div>
      <h5>
        {props.icon} {props.value}
      </h5>
      <p>{props.label}</p>
    </div>
  );
}

export default Stats;
