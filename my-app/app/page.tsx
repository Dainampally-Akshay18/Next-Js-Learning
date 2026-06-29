// "use client"
import Image from "next/image";
// import { useState, useEffect } from "react";

import fs from "fs/promises"
export default function Home() {
  console.log("Hey i am harry")

  let e=fs.readFile(".gitignore")
  e.then((e)=>{console.log(e.toString())})
  // const [Count, setCount] = useState(0)
  // const onclick=()=>{
  //   setCount(Count+1)
  // }
  return (
    <>
    <div>
      <h1>I am component </h1>
        {/* {Count}</h1> */}
      {/* <button onClick={()=>{onclick()}}>Click me</button> */}
    </div>
    </>
  );
}
