import { db } from "@/db";
import { roles } from "@/db/schema";
import { isNull, and, eq } from "drizzle-orm";

const getRoles = async () => {
  return await db.select().from(roles).where(isNull(roles.isDelete));
};

const createRoles = async (body) => {
  const result = await db
    .insert(roles)
    .values({
      name: body.name,
    })
    .returning();
  return result[0];
};

const updateRoles = async (id, body) => {
  const result = await db
    .update(roles)
    .set({
      name: body.name,
    })
    .where(and(eq(roles.id, id), isNull(roles.isDelete)))
    .returning();
  return result[0];
};

const deleteRoles = async (id) => {
  const result = await db
    .update(roles)
    .set({
      isDelete: new Date(),
    })
    .where(and(eq(roles.id, id), isNull(roles.isDelete)))
    .returning();
  return result[0];
};

export { getRoles, createRoles, updateRoles, deleteRoles };
