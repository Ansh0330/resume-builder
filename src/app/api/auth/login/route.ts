import { connectDB } from "@/lib/mongodb";
import UserModel from "@/models/User.model";
import { APIResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";
import { generateToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, message: "Email and password are required" },
        { status: 400 },
      );
    }

    const isExistingUser = await UserModel.findOne({ email });
    if (!isExistingUser) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, message: "User does not exist" },
        { status: 404 },
      );
    }

    const isPasswordValid = await isExistingUser.comparePassword(password);
    if (!isPasswordValid) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, message: "Invalid password" },
        { status: 401 },
      );
    }

    const token = generateToken({ userId: isExistingUser._id.toString() });

    const response = NextResponse.json<APIResponse<object>>(
      {
        success: true,
        message: "User logged in successfully",
        data: {
          user: {
            _id: isExistingUser._id.toString(),
            name: isExistingUser.name,
            email: isExistingUser.email,
          },
        },
      },
      { status: 200 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.log("Error in login API ", error);
    return NextResponse.json<APIResponse<null>>(
      { success: false, message: "Internal server error in Login API" },
      { status: 500 },
    );
  }
}
