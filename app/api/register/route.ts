import { connectDB } from "@/lib/db";
import User from "@/app/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const body = await req.json();

  await connectDB();

  const hashedPassword = await bcrypt.hash(body.password, 10);

  const user = await User.create({
    ...body,
    password: hashedPassword,
  });

  return Response.json(user);
}