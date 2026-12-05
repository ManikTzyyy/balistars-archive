"use client";
import Header from "@/components/layout/HeaderPage";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import { useState, useEffect } from "react";

export default function UserPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState([]);
  const [role, setRole] = useState([]);
  async function fetchRole() {
    try {
      const res = await fetch("/api/roles");
      const response = await res.json();
      setRole(response.data);
    } catch (error) {
      console.log(error);
    }
  }
  async function fetchData() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users");
      const response = await res.json();
      setUser(response.data);
    } catch (error) {
      console.log(error);
     
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchData();
    fetchRole();
  }, []);
  console.log(user);

  return (
    <>
      <div className="mb-8">
        <Header 
          title="USERS"
          desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers"
          showSearch
          createTo="/user/create"
        />
      </div>
      <div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/3">Name</TableHead>
              <TableHead>User Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="py-40">
                  <div className="flex items-center justify-center">
                    <Spinner className="size-8" />
                  </div>
                </TableCell>
              </TableRow>
            ) : user.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              user.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="w-1/3">{e.name}</TableCell>
                  <TableCell>{e.username}</TableCell>
                  <TableCell>{role.find((r) => r.id === e.roleId)?.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <IconTrash stroke={1} />
                      <IconPencil stroke={1} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
