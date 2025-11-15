"use client"
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function SignUp () {
  const [name , setname] = useState("") ;
  const [password , setPassword] = useState("") ;
  const [email , setemail] = useState("") ;
  const router = useRouter() ;

  async function handleClick () {
    const response = await axios.post("/api/signup" , {
      email , name , password
    })
    if (response.statusText == "OK"){
      router.push("/api/auth/signin") 
    }
  }
  return(
    <div>
      <input type="text" value={email} onChange={(e) => setemail(e.target.value)} placeholder="abc@gmail.com"/>
      <input type="text" value={name} onChange={(e) => setname(e.target.value)} placeholder="Henry"/>
      <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="(*^#UHS@&*^)" />
      <button onClick={() => handleClick()}>SignUp</button>
    </div>
  )
}