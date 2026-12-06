"use client";
import Header from "@/components/layout/HeaderPage";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import { useState, useEffect } from "react";

export default function RolePage() {
  const [open, setOpen] = useState(false);
  function openDialog() {
    setOpen(true);
  }
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState([]);
  async function fetchData() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/roles");
      const response = await res.json();
      setRole(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Error fetch data", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="mb-8">
        <Header
          addPopup={() => {
            openDialog();
          }}
          title="USER ROLES"
          desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers"
          createMode="dialog"
        />
      </div>
      <div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-5/6">Name</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={2} className="py-40">
                  <div className="flex items-center justify-center">
                    <Spinner className="size-8" />
                  </div>
                </TableCell>
              </TableRow>
            ) : role.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={2} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              role.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="w-5/6">{e.name}</TableCell>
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
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CREATE ROLE</DialogTitle>
          </DialogHeader>

          <div>
            <Label className="mb-2">Role</Label>
            <Input placeholder="Enter role" />
          </div>

          <DialogFooter>
            <Button
              className="rounded-2xl"
              variant="outline"
              onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button
              className="bg-green-600 rounded-2xl"
              onClick={() => setOpen(false)}>
              Create Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
