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

export default function DepartmentPage() {
  // Read Data
  const [isLoading, setIsLoading] = useState(true);
  const [department, setDepartment] = useState([]);
  async function fetchData() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/departments");
      const response = await res.json();
      setDepartment(response.data);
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

  // Create Data
  const [open, setOpen] = useState(false);
  function openDialog() {
    setOpen(true);
  }
  const [formData, setFormData] = useState({
    name: "",
  });

  const [isCreating, setIsCreating] = useState(false);
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      setIsCreating(true);
      const res = await fetch("/api/departments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (!res.ok) {
        throw result;
      }
      toast.success("Department Created");
      setOpen(false);
      await fetchData();
      return result;
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsCreating(false);
    }
  };

  // Update Data
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const handleEdit = (item) => {
    setSelectedDepartmentId(item.id);
    setFormData({
      name: item.name,
    });
    setOpen(true);
  };

  const handleUpdate = async () => {
    try {
      setIsUpdating(true);
      const res = await fetch(`/api/departments/${selectedDepartmentId}`, {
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
      toast.success("Department Updated");
      setOpen(false);
      await fetchData();
      return result;
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete Data
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedDelete, setSelectedDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const confirmDelete = (item) => {
    setSelectedDelete(item);
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const res = await fetch(`/api/departments/${selectedDelete.id}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (!res.ok) {
        throw result;
      }
      toast.success("Department Deleted");
      setOpenDelete(false);
      await fetchData();
      return result;
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="mb-8">
        <Header
          addPopup={() => {
            openDialog();
          }}
          title="DEPARTMENTS"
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
            ) : department.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={2} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              department.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="w-5/6">{e.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Button variant="ghost" onClick={() => confirmDelete(e)}>
                        <IconTrash />
                      </Button>
                      <Button variant="ghost" onClick={() => handleEdit(e)}>
                        <IconPencil />
                      </Button>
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
            <DialogTitle>CREATE DEPARTMENT</DialogTitle>
          </DialogHeader>

          <div>
            <Label className="mb-2">Department Name</Label>
            <Input
              placeholder="Enter department name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <DialogFooter>
            <Button
              className="rounded-2xl"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 rounded-2xl"
              onClick={selectedDepartmentId ? handleUpdate : handleCreate}
              disabled={isCreating || isUpdating}
            >
              {selectedDepartmentId
                ? isUpdating
                  ? "Updating..."
                  : "Update Data"
                : isCreating
                  ? "Saving..."
                  : "Create Data"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CONFIRM DELETE</DialogTitle>
          </DialogHeader>

          <div>
            <p className="text-sm">
              Are you sure you want to delete this department?
            </p>
          </div>

          <DialogFooter>
            <Button
              className="rounded-2xl"
              variant="outline"
              onClick={() => setOpenDelete(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              className="bg-red-600 text-white rounded-2xl"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
