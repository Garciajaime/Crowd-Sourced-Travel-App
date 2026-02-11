import React from "react";

function FormInput({ label, type = "text", placeholder }) {
  return (
    <>
      <label>{label}</label>
      <input type={type} placeholder={placeholder} />
    </>
  );
}

export default FormInput;
