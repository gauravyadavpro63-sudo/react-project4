import React,{useState,useMemo,useEffect, useCallback,useRef} from "react";
import ReactDOM from "react-dom/client";


function Main(){
  
const [number,setnumber]=useState(0);
// const [febonaci,setfebonaci]=useState("");
const [febonaci,setfebonaci]=useState("");
const [result,setresult]=useState("");


let solve=useCallback((n)=>{
   if(n<=1){
    return n;
   }
   return(solve(n-1)+solve(n-2));
},[]);
// let result=useMemo(()=>solve((febonaci)),[febonaci])
 useEffect(()=>setresult(solve(febonaci)),[febonaci]);
  let money=useRef(0);
 

  return(
  <>
  <div>
   <h1>counter is:{number} </h1>
   <button onClick={()=>setnumber(number+1)}>increment</button>
   <button onClick={()=>setnumber(number-1)}>decrement</button>
  </div>

  <div>
    <h1>febonaci number is: {result}</h1>
    <input type="number" value={febonaci} onChange={(event)=>setfebonaci(Number(event.target.value))}/>
  </div>

  <div>
    <h1>money value is {money.current}</h1>
    <button onClick={()=>{money.current=money.current+1 
        console.log(money.current)
    }}>increase</button>
    
  </div>
  </>
  )
}


const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Main/>);

