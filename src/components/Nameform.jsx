import React, { useState } from 'react';

const Nameform = () => {

    // 1. crate a state variable called name
    const [name,setName] = useState("");
  return (
    <div>
        <h1>enter your name</h1>
        <input
         type="text"
        value={name}
        onChange={(e) => {
            setName(e.target.value);
        }}
        placeholder="eg. John Doe"
        />
        <p>Your name is:{name}</p>
    </div>
  );
};

export default Nameform;