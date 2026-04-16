import { connectDB } from "@/lib/db";
import Task from "@/app/models/Task";

export async function GET() {
  await connectDB();
  return Response.json(await Task.find());
}

export async function POST(req: Request) {
  const body = await req.json();

  await connectDB();

  const task = await Task.create(body);
  return Response.json(task);
}