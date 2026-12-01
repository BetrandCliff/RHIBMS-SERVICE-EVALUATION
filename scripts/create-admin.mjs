import "dotenv/config";
import {PrismaClient} from "@prisma/client";
import {PrismaNeonHTTP} from "@prisma/adapter-neon";
import bcrypt from "bcryptjs";
import {createInterface} from "node:readline/promises";
import {stdin,stdout} from "node:process";

async function ask(question){
  if(!stdin.isTTY){
    throw new Error("Run this command in an interactive terminal or set ADMIN_EMAIL and ADMIN_PASSWORD in the environment.");
  }
  const prompt=createInterface({input:stdin,output:stdout});
  try{
    return (await prompt.question(question)).trim();
  }finally{
    prompt.close();
  }
}

function askPassword(question){
  if(!stdin.isTTY||typeof stdin.setRawMode!=="function"){
    throw new Error("Run this command in an interactive terminal or set ADMIN_PASSWORD in the environment.");
  }

  return new Promise((resolve,reject)=>{
    let password="";
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();

    function finish(error){
      stdin.off("data",onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\n");
      if(error) reject(error);
      else resolve(password);
    }

    function onData(data){
      for(const character of data.toString("utf8")){
        if(character==="\u0003"){
          finish(new Error("Password entry cancelled."));
          return;
        }
        if(character==="\r"||character==="\n"){
          finish();
          return;
        }
        if(character==="\u007f"||character==="\b"){
          password=Array.from(password).slice(0,-1).join("");
        }else if(character>=" "){
          password+=character;
        }
      }
    }

    stdin.on("data",onData);
  });
}

if(!process.env.DATABASE_URL){
  console.error("DATABASE_URL is missing. Add it to the project .env file, then run this command again.");
  process.exit(1);
}

let email=process.env.ADMIN_EMAIL?.trim().toLowerCase();
let name=process.env.ADMIN_NAME?.trim()||"University Administrator";
let password=process.env.ADMIN_PASSWORD;

try{
  if(!email) email=(await ask("Administrator email: ")).toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    console.error("Enter a valid administrator email address.");
    process.exit(1);
  }
  if(!password){
    password=await askPassword("Administrator password (input hidden): ");
    const confirmation=await askPassword("Confirm password (input hidden): ");
    if(password!==confirmation){
      console.error("The passwords do not match.");
      process.exit(1);
    }
  }
  if(password.length<8||!/[^\p{L}\p{N}]/u.test(password)){
    console.error("The administrator password must be at least 8 characters and include a special character.");
    process.exit(1);
  }
}catch(error){
  console.error(error instanceof Error?error.message:"Could not read administrator credentials.");
  process.exit(1);
}

const adapter=new PrismaNeonHTTP(process.env.DATABASE_URL,{});
const db=new PrismaClient({adapter});
try{
  const passwordHash=await bcrypt.hash(password,12);
  const user=await db.user.upsert({
    where:{email},
    update:{name,passwordHash},
    create:{name,email,passwordHash,role:"SUPER_ADMIN"}
  });
  console.log(`Administrator account ready: ${user.email}`);
}catch(error){
  console.error("Could not create the administrator. Check the database connection and run `npx prisma migrate dev --name init`.");
  if(error&&typeof error==="object"&&"code" in error) console.error(`Database error code: ${String(error.code)}`);
  process.exitCode=1;
}finally{
  await db.$disconnect();
}
