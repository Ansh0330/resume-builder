import { IUser } from "@/types/user.types";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

interface UserDocument extends Omit<IUser, "_id">, mongoose.Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<UserDocument>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, "Mobile is required"],
      unique: true,
      trim: true,
      minLength: [10, "Mobile number must be at least 10 characters long"],
      maxLength: [10, "Mobile number must be at most 10 characters long"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minLength: [6, "Password must be at least 6 characters long"],
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = bcrypt.hashSync(this.password, 10);
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string,
) {
  return bcrypt.compareSync(candidatePassword, this.password);
};

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
