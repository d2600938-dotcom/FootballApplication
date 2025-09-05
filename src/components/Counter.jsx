import React,{useState} from "react";

export function Counter(){

    const [count,setCount] = useState(0);
    const increment =()=> setCount(count + 1);
    const decrement = () => setCount(count-1);
    const reset = () => setCount(0);

    return(
        <>
        <div className="containerOfCounter">
            <h1>COUNTER</h1>
            <h2>{count}</h2>

            <button onClick={increment} className="increase">+</button>
            <button onClick={decrement} className="decrease">-</button>
            <button onClick={reset} className="reset">Reset</button>
        </div>
        </>
    );
}