import React from "react";

function FormInput({ label, value, onChange, type = "text", placeholder, inputName }) {
  return (
    <>
      <label>{label}</label>
      <input
        name={inputName}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder} 
        />
    </>
  );
}

export default FormInput;
