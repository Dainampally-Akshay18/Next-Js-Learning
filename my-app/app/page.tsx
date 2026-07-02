import Image from "next/image";
import  fs from "fs/promises"
import SubmitAction from "@/actions/form"
export default function Home() {


  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen py-2 border border-b-black bg-blue-200">
    <div className="flex flex-col items-center justify-center  py-2 border border-b-black bg-yellow-400 h-36  w-84">
      <form action={SubmitAction}>
        <div className="gap-4"><label htmlFor="name">Name :   </label>
          <input type="text" name="name" id="name" className=" gap-4 text-black border border-black" />
        </div>
        <div className="gap-4" > <label htmlFor="add">Address :  </label>
          <input type="text" name="add" id="add" className="gap-4 text-black border border-black " />
        </div>
        <div className="gap-4">
          <button className="bg-blue-400 text-l gap-4 border border-black justify-center">Submit</button>
        </div>
      </form>
    </div>

    </div>
    
    </>
  );
}
