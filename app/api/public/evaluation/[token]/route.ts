import {NextResponse} from "next/server";
import {z} from "zod";

const EvaluationSchema=z.object({
 overallScore:z.number().int().min(1).max(5),
 professionalism:z.number().int().min(1).max(5).optional(),
 courteous:z.number().int().min(1).max(5).optional(),
 comment:z.string().trim().max(1000).optional()
});

export async function POST(req:Request,{params}:{params:Promise<{token:string}>}){
 const {token}=await params;
 if(!token || token.length<3) return NextResponse.json({error:"Invalid evaluation link"},{status:400});
 let body:unknown;
 try{body=await req.json()}catch{return NextResponse.json({error:"Invalid request body"},{status:400})}
 const result=EvaluationSchema.safeParse(body);
 if(!result.success) return NextResponse.json({error:"Invalid evaluation data",details:result.error.issues},{status:400});
 // TODO: persist to PostgreSQL using Prisma after database configuration.
 return NextResponse.json({ok:true});
}