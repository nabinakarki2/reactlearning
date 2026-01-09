import React, { useEffect, useState} from 'react'

const Timer = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Hello World");
        const timer =setInterval(() => setCount((c) => c+1), 1000 );
    return()=> clearInterval(timer);

    },[]);

  return (
    <div>Example</div>
  )
}

export default Timer