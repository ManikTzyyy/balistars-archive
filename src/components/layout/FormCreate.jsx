"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const items = [
  { label: "Super Admin", value: "admin" },
  { label: "Guest", value: "guest" },
];

export default function Form({ title = "Judul" }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-5">
      <Button
        variant="outline"
        onClick={() => router.back()}
        className="border-stone-700 px-8 w-fit rounded-2xl"
      >
        Back
      </Button>
      <h1 className="text-3xl text-stone-700 font-bold dark:text-white">
        {title}
      </h1>
      <div>
        <FieldGroup className="flex">
          <Field>
            <FieldLabel htmlFor="fieldgroup-name">Username</FieldLabel>
            <Input id="fieldgroup-name" placeholder="Jordan Lee" />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input id="password" type="password" placeholder="********" />
          </Field>
          <Field className="w-full max-w-xs">
            <FieldLabel>Role</FieldLabel>
            <Select items={items}>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {items.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal" className="justify-end gap-2">
            <Button
              type="button"
              className="bg-yellow-400 px-7 py-4 rounded-2xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-green-600 px-10 py-4 rounded-2xl"
            >
              Create Data
            </Button>
          </Field>
        </FieldGroup>
      </div>
    </div>
  );
}
