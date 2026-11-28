import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode"
export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      // button name
      name: "myLogin",
      // inputs info
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: {
          label: "password",
          type: "password",
          placeholder: "*******",
        },
      },
      //   function to call api ====> when click on button
      async authorize(credentials, req) {
        // excute when call api
        // get forms values
        // on success ==> return object user data
        // on error ==> return null / false / error
        try {
          const res = await fetch(
            `https://ecommerce.routemisr.com/api/v1/auth/signin`,
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: { "content-type": "application/json" },
            },
          );
          const result = await res.json();
          
          if (!res.ok) {
            throw new Error(result.message||"invaild login");
          }console.log("result of login",result)
          // will return date & go to "/"
          const jwt:{id:string} = jwtDecode(result.token)
        //   console.log("jwt decode",jwt)
          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken:result.token
          };
        } catch (err) {
          console.log("erroe from api", err);
          throw new Error((err as Error).message)
        }
        // return null;
      },
    }),
  ],
  callbacks:{
jwt(param){
    // console.log(param)
    if(param.user){
     param.token.routeToken =param.user.accessToken
    param.token.id = param.user.id   
    }
    
    return param.token
},
session({token,session}){
session.user.id=token.id

    return session
}
  },
  pages:{
    signIn :"/login"
  }
};
