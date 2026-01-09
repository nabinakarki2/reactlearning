import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);//defining usestate
  return (
    <div>
      <div>
        <h1>Count: {count}</h1>
        <button
          onClick={() => {
            setCount(count + 2);
          }}
        >
          Increase
        </button>

        <button
          onClick={() => {
            setCount(count - 2);
          }}
        >
          Decrease
        </button>


      </div>
    </div>
  );
};

export default Counter;