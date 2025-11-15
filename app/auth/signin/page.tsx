"use client"
import { signIn , signOut, useSession  } from "next-auth/react";

export default function Signin () {
  const {  data , status} = useSession() ;
  if (status == "authenticated"){
    return <div>
      <button className="text-red-700" onClick={() => signOut()}>SignOut</button>
    </div>
  }
  return <div>
    <button className="text-emerald-800" onClick={() => signIn()}>SignIn</button>
  </div>
}  ;