"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useParams } from "next/navigation";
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
import { toast } from "sonner";

export default function UpdateUserPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UpdateUserForm />
    </Suspense>
  );
}

export function UpdateUserForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [role, setRole] = useState([]);
  const [formData, setFormData] = useState({
  name: "",
  username: "",
  password: "",
  roleId: "",
});
  const params = useParams();
  const id = params.id;

  async function fetchDataRole() {
    setLoading(true);
    try {
      const res = await fetch(`/api/roles`);
      const response = await res.json();

      if (!res.ok) {
        throw result;
      }
      setRole(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Error fetch data", { description: error.message });
    } finally {
      setLoading(false);
    }
  }
  async function fetchDataUser() {
    setLoading(true);
    try {
      const res = await fetch(`/api/users/${id}`);
      const response = await res.json();

      if (!res.ok) {
        throw result;
      }
    setFormData({
      name: response.data.name ?? "",
      username: response.data.username ?? "",
      password: "",
      roleId: response.data.roleId ?? "",
    });
    } catch (error) {
      console.log(error);
      toast.error("Error fetch data", { description: error.message });
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchDataRole();
    fetchDataUser();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (!res.ok) {
        throw result;
      }
      toast.success("User Updated");
      router.push("/master/users");
      return result;
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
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
        EDIT USER
      </h1>
      <form onSubmit={handleUpdate}>
        <FieldGroup className="flex">
          <Field>
            <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
            <Input
              id="fieldgroup-name"
              placeholder="Jordan Lee"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="fieldgroup-name">Username</FieldLabel>
            <Input
              id="fieldgroup-name"
              placeholder="Jordanlee"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              placeholder="********"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </Field>
          <Field className="w-full max-w-xs">
            <FieldLabel>Role</FieldLabel>
            <Select
              value={formData.roleId}
              onValueChange={(value) =>
                setFormData({ ...formData, roleId: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {role.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal" className="justify-end gap-2">
            <Button
              type="button"
              onClick={() => router.push("/master/users")}
              className="bg-yellow-400 px-7 py-4 rounded-2xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-green-600 px-10 py-4 rounded-2xl"
            >
              {loading ? "Saving..." : "Edit Data"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
