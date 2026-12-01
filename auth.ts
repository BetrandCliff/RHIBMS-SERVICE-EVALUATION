import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {compare} from "bcryptjs";
import {z} from "zod";
import {getDb} from "@/lib/db";

const credentialsSchema=z.object({
  email:z.string().trim().email().max(254),
  password:z.string().min(1).max(128)
});

export const {handlers,auth,signIn,signOut}=NextAuth({
  trustHost:true,
  providers:[
    Credentials({
      credentials:{
        email:{label:"Email",type:"email"},
        password:{label:"Password",type:"password"}
      },
      async authorize(credentials){
        const parsed=credentialsSchema.safeParse(credentials);
        if(!parsed.success) return null;

        const db=await getDb();
        const user=await db.user.findUnique({
          where:{email:parsed.data.email.toLowerCase()}
        });
        if(!user) return null;

        const passwordMatches=await compare(parsed.data.password,user.passwordHash);
        if(!passwordMatches) return null;

        return {id:user.id,name:user.name,email:user.email,role:user.role};
      }
    })
  ],
  pages:{signIn:"/login"},
  session:{strategy:"jwt"},
  callbacks:{
    jwt({token,user}){
      if(user) token.role=user.role;
      return token;
    },
    session({session,token}){
      if(session.user && token.sub){
        session.user.id=token.sub;
        if(token.role==="SUPER_ADMIN"||token.role==="UNIVERSITY_ADMIN"||token.role==="OFFICE_MANAGER"){
          session.user.role=token.role;
        }
      }
      return session;
    }
  }
});
