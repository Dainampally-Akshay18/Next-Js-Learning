"use client";
import Image from "next/image";
export default function Home() {
  const handleclick = async()=>{
    let data = {
      name:"Harry",
      role : "Coder"
    }
    let a = await fetch("/api/add",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(data)
    }
    )
    let res= await a.json();
    
    console.log(res)
  }

  return (
    <>
    <div>
      <h1 className="text-2xl font-bold">Next Js API Rouutes demo </h1>
    </div>
    <button className="bg-blue-500 text-center text-white p-2 rounded h-12 w-24" onClick={handleclick}>click me</button>
    </>
  );
}
