import { createUsers, updateUsers } from "@/repositories/user.repository";
import { hashPassword } from "./password.services";

const registerUser = async (body) => {
  const hashedPassword = await hashPassword(body.password);

  return await createUsers({
    ...body,
    username: body.username,
    password: hashedPassword,
  });
};

const editUser = async (id, body) => {
  const updateData = {
    name: body.name,
    username: body.username,
    roleId: body.roleId,
  };

  if (body.password?.trim()) {
    updateData.password = await hashPassword(body.password);
  }

  return await updateUsers(id, updateData);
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
export const validateUpdateUser = (body) => {
  if (!body?.name?.trim()) {
    return "Name is required";
  }

  if (!body?.username?.trim()) {
    return "Username is required";
  }

  if (/\s/.test(body.username)) {
    return "Username cannot contain spaces";
  }

  if (!body?.roleId?.trim()) {
    return "Role is required";
  }

  if (body.password && !body.password.trim()) {
    return "Password is invalid";
  }

  return null;
};
export { registerUser, validateUser, editUser };
