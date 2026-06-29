import jwt from "jsonwebtoken";
import { jwtPayload } from "@/types/user.types";

export const generateToken = (payload: jwtPayload): string => {
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "1h" });
};

export const verifyToken = (token: string): any => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    return decoded;
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
};
