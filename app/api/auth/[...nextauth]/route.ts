
import { Prisma } from "@/app/lib/db";
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
  CredentialsProvider({

    name: "Credentials",

    credentials: {
      email: { label: "email", type: "text", placeholder: "abc@gmail.com" },
      password: { label: "Password", type: "password" }
    },
    
    async authorize(credentials, req) {
      // Add logic here to look up the user from the credentials supplied
      const email = credentials?.email ;
      const password = credentials?.password ;
      const user = await Prisma.user.findFirst({
        where : {
          email : email ,
          password : password
        }
      })

      if (user) {
        // Any object returned will be saved in `user` property of the JWT
        return user
      } else {
        // If you return null then an error will be displayed advising the user to check their details.
        return null

        // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
      }
    }
  })
]
})

export { handler as GET, handler as POST }