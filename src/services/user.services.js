import { createUsers } from "@/repositories/user.repository";
import { hashPassword } from "./password.services";

const registerUser = async (body) => {
  const hashedPassword = await hashPassword(body.password);

  return await createUsers({
    ...body,
    username: body.username,
    password: hashedPassword,
  });
};

export const validateUser = (body) => {
  if (!body?.username?.trim()) {
    return "Username is required";
  }

  if (!body?.password?.trim()) {
    return "Password is required";
  }

  if (!body?.name?.trim()) {
    return "Name is required";
  }

  if (!body?.roleId?.trim()) {
    return "Role is required";
  }

  if (/\s/.test(body.username)) {
    return "Username cannot contain spaces";
  }

  return null;
};

export { registerUser, validateUser };
