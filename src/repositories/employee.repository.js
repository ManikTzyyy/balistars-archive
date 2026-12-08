import { db } from "@/db";
import { employees, departments } from "@/db/schema";
import { isNull, eq, desc, or, and, ilike } from "drizzle-orm";

const getEmployees = async ({ page = 1, limit = 10, search = "" } = {}) => {
  const offset = (page - 1) * limit;

  const conditions = [isNull(employees.isDelete)];

  if (search) {
    conditions.push(
      or(
        ilike(employees.fullname, `%${search}%`),
        ilike(employees.email, `%${search}%`),
      ),
    );
  }

  const data = await db
    .select({
      id: employees.id,
      fullname: employees.fullname,
      address: employees.address,
      gender: employees.gender,
      phone: employees.phone,
      email: employees.email,
      department: { id: departments.id, name: departments.name },
      date_join: employees.dateJoin,
      status: employees.status,
      isDelete: employees.isDelete,
    })
    .from(employees)
    .leftJoin(departments, eq(employees.departmentId, departments.id))
    .where(and(...conditions))
    .orderBy(desc(employees.id))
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

const createEmployees = async (body) => {
  const res = await db
    .insert(employees)
    .values({
      fullname: body.fullname,
      address: body.address,
      gender: body.gender,
      phone: body.phone,
      email: body.email,
      departmentId: body.departmend_id,
      dateJoin: body.date_join,
      status: true,
    })
    .returning();

  return res;
};

const updateEmployees = async (id, body) => {
  const result = await db
    .update(employees)
    .set(body)
    .where(and(eq(employees.id, id), isNull(employees.isDelete)))
    .returning();

  return result[0] ?? null;
};

const deleteEmployees = async (id) => {
  const result = await db
    .update(employees)
    .set({
      isDelete: new Date(),
    })
    .where(and(eq(employees.id, id), isNull(employees.isDelete)))
    .returning();
  return result[0];
};

export { getEmployees, createEmployees, updateEmployees, deleteEmployees };
