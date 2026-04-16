import { connectDB } from "@/lib/db";
import Projects from "@/app/projects/page";

export async function GET() {
  await connectDB();
  return Response.json(await Projects.find());
}

export async function POST(req: Request) {
  const body = await req.json();

  await connectDB();

  const project = await Projects.create(body);
  return Response.json(project);
}