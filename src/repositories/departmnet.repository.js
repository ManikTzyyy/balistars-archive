import { db } from "@/db";
import { departments } from "@/db/schema";
import { isNull, and, eq } from "drizzle-orm";

const getDepartments = async () => {
  return await db
    .select()
    .from(departments)
    .where(isNull(departments.isDelete));
};

const createDepartment = async (body) => {
  const result = await db
    .insert(departments)
    .values({
      name: body.name,
    })
    .returning();
  return result[0];
};

const updateDepartment = async (id, body) => {
  const result = await db
    .update(departments)
    .set({
      name: body.name,
    })
    .where(and(eq(departments.id, id), isNull(departments.isDelete)))
    .returning();
  return result[0];
};

const deleteDepartment = async (id) => {
  const result = await db
    .update(departments)
    .set({
      isDelete: new Date(),
    })
    .where(and(eq(departments.id, id), isNull(departments.isDelete)))
    .returning();
  return result[0];
};

export { getDepartments, createDepartment, updateDepartment, deleteDepartment };
