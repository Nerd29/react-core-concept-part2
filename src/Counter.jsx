import { useState } from "react";

export default function Counter(){
    const[count,setCount]=useState(0)

    const handleAdd=()=>{
        const newCount=count+5;
        setCount(newCount)
    }

    return(
        <div style={{
            border:'2px solid yellow'
        }}>
            <h3>Count: {count}</h3>
            <button onClick={handleAdd}>Click</button>
        </div>
    )
}



    
