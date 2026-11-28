import {
  pgTable,
  uuid,
  varchar,
  date,
  boolean,
  timestamp,
  unique
} from "drizzle-orm/pg-core";
// DEPARTMENTS
export const departments = pgTable("departments", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name").notNull(),
  isDelete: timestamp("is_delete", {
    withTimezone: true,
  }),
});

// EMPLOYEES
export const employees = pgTable("employees", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullname: varchar("fullname"),
  address: varchar("address"),
  gender: varchar("gender"),
  phone: varchar("phone"),
  email: varchar("email"),
  departmentId: uuid("department_id")
    .notNull()
    .references(() => departments.id),
  dateJoin: date("date_join", { mode: "string" }),
  status: boolean("status").default(true),
  isDelete: timestamp("is_delete", {
    withTimezone: true,
  }),
});

// ROLES
export const roles = pgTable("roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name").notNull(),
  isDelete: timestamp("is_delete", {
    withTimezone: true,
  }),
});

// USERS
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name"),
  username: varchar("username").notNull().unique(),
  password: varchar("password"),
  roleId: uuid("role_id").references(() => roles.id),
  isDelete: timestamp("is_delete", {
    withTimezone: true,
  }),
});
