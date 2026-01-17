import React from "react";

const Input = ({
  type = "text",
  isDisable = false,
  placeholder,
  value,
  onChange = () => {},
}) => {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ width: "600px", height: "50px", fontsize: "32px" }}
        disabled={isDisable === true ? true : false}
      />
    </div>
  );
};

export default Input;
