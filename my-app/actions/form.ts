"use server"
import fs from "fs/promises"
const SubmitAction = async (e)=>{
    
    console.log(e.get("name"),e.get("add"))
    let a = await fs.writeFile("harry.txt",`Name is ${e.get("name")}  and Address is ${e.get("add")}`)
    console.log(a)

  }

  export default SubmitAction