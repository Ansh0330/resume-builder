import { connectDB } from "@/lib/mongodb";
import { APIResponse } from "@/types/api.types";
import { RegisterBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";
import UserModel from "@/models/User.model";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body: RegisterBody = await req.json();

    const { name, email, mobile, password } = body;

    if (!name || !email || !mobile || !password) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }

    const isExistingUser = await UserModel.findOne({ email });

    if (isExistingUser) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, message: "User already exists" },
        { status: 409 },
      );
    }

    const newUser = await UserModel.create({ name, email, mobile, password });

    const token = generateToken({ userId: newUser._id.toString() });

    const response = NextResponse.json<APIResponse<object>>(
      {
        success: true,
        message: "User registered successfully",
        data: {
          user: {
            _id: newUser._id.toString(),
            name: newUser.name,
            email: newUser.email,
          },
        },
      },
      { status: 201 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.log("Error in register API ", error);
    return NextResponse.json<APIResponse<null>>(
      {
        success: false,
        message: "Internal Server Error in Register API",
        errors: (error as Error).message,
      },
      { status: 500 },
    );
  }
}
