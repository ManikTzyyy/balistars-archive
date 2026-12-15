import { db } from "@/db";
import { users, roles } from "@/db/schema";
import { isNull, desc, or, ilike, eq, and } from "drizzle-orm";

const getUsers = async ({ page = 1, limit = 10, search = "" } = {}) => {
  const offset = (page - 1) * limit;

  const conditions = [isNull(users.isDelete)];

  if (search) {
    conditions.push(
      or(
        ilike(users.name, `%${search}%`),
        ilike(users.username, `%${search}%`),
      ),
    );
  }

  const data = await db
    .select({
      id: users.id,
      name: users.name,
      username: users.username,
      role: {
        id: roles.id,
        name: roles.name,
      },
      isDelete: users.isDelete,
    })
    .from(users)
    .leftJoin(roles, eq(users.roleId, roles.id))
    .where(and(...conditions))
    .orderBy(desc(users.id))
    .limit(limit + 1)
    .offset(offset);

  const hasNext = data.length > limit;

  if (hasNext) {
    data.pop();
  }

  return {
    data,
    pagination: {
      page,
      limit,
      hasNext,
      hasPrevious: page > 1,
    },
  };
};

const createUsers = async (body) => {
  const result = await db
    .insert(users)
    .values({
      name: body.name,
      username: body.username,
      password: body.password,
      roleId: body.roleId,
    })
    .returning({
      id: users.id,
      name: users.name,
      username: users.username,
      roleId: users.roleId,
    });

  return result[0];
};

const updateUsers = async (id, body) => {
  const result = await db
    .update(users)
    .set(body)
    .where(and(eq(users.id, id), isNull(users.isDelete)))
    .returning({
      id: users.id,
      name: users.name,
      username: users.username,
      roleId: users.roleId,
    });

  return result[0] ?? null;
};

const deleteUsers = async (id) => {
  const result = await db
    .update(users)
    .set({
      isDelete: new Date(),
    })
    .where(and(eq(users.id, id), isNull(users.isDelete)))
    .returning({
      id: users.id,
      name: users.name,
      username: users.username,
      roleId: users.roleId,
    });
  return result[0];
};

const getUserById = async (id) => {
  const result = await db
    .select({
      id: users.id,
      name: users.name,
      username: users.username,
      roleId: users.roleId,
    })
    .from(users)
    .where(
      and(
        eq(users.id, id),
        isNull(users.isDelete)
      )
    );

  return result[0];
};

export { getUsers, createUsers, updateUsers, deleteUsers, getUserById };
