import { userModel } from "../models/userSchema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const saltRounds = 10;

interface RegisterParam {
  fullName: string;
  email: string;
  password: string;
}
export const register = async ({
  fullName,
  email,
  password,
}: RegisterParam) => {
  const findUser = await userModel.findOne({ email });
  if (findUser) {
    return { data: "The email is already used", status: 409 };
  }
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  const newUser = await new userModel({
    fullName,
    email,
    password: hashedPassword,
  });
  await newUser.save();
  return { data: newUser, status: 201 };
};

interface LoginParam {
  email: string;
  password: string;
}
export const login = async ({ email, password }: LoginParam) => {
  const findUser = await userModel.findOne({ email });
  if (!findUser) {
    return { data: "Incorrect password or email", status: 409 };
  }
  const findPassword = await bcrypt.compare(password, findUser.password);
  const JWT_SECRET = "43d1b5d2af5ab8dafe2ce1b7157df5aa";
  if (findPassword) {
    const token = jwt.sign(
      { id: findUser._id, email: findUser.email },
      JWT_SECRET,
      { expiresIn: "1h" } // token valid for 1 hour
    );
    return { data: { findUser, token }, status: 200 };
  }
  return { data: "Incorrect password or email", status: 409 };
};
