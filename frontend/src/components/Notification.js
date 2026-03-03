//frontend/src/components/Notification.js 

import React from "react";

function Notification ({ message, type }) {
    if (!message) return null; 

     return (
    <div className={`notification ${type}`}>
      {message}
    </div>
  );
}

export default Notification;

