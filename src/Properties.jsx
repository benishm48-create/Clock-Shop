import React from "react";

const Properties = ({
  padd,
  border,
  bg,
  col,
  font,
  br,
  text,
  cursor,
  transition,
  mt,
  width,
  onClick,
}) => {
  return (
    <div className="btn_div">
      <button
        className="btn"
        onClick={onClick}
        style={{
          padding: padd,
          border: border,
          background: bg,
          color: col,
          fontSize: font,
          borderRadius: br,
          cursor: cursor,
          transition: transition,
          marginTop: mt,
          width: width,
        }}
      >
        {text}
      </button>
    </div>
  );
};

export default Properties;
