import "server-only";
import {PrismaClient} from "@prisma/client";
import {PrismaNeonHTTP} from "@prisma/adapter-neon";
import {getCloudflareContext} from "@opennextjs/cloudflare";

const globalForPrisma = globalThis as unknown as {prisma?: PrismaClient};

export async function getDb(){
  if(globalForPrisma.prisma) return globalForPrisma.prisma;

  const connectionString=process.env.DATABASE_URL??getCloudflareContext().env.DATABASE_URL;
  if(!connectionString) throw new Error("DATABASE_URL is not configured.");

  const adapter=new PrismaNeonHTTP(connectionString,{});
  const db=new PrismaClient({adapter});
  globalForPrisma.prisma=db;
  return db;
}
