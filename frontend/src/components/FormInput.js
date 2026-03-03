import React from "react";

function FormInput({ label, value, onChange, type = "text", placeholder }) {
  return (
    <>
      <label>{label}</label>
      <input 
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder} 
        />
    </>
  );
}

export default FormInput;
