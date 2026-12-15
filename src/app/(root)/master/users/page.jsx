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
import { Spinner } from "@/components/ui/spinner";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function UserPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState([]);
  const router = useRouter();

  // Search & Pagination Data
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [pagination, setPagination] = useState({
    hasNext: false,
    hasPrevious: false,
  });
  const [search, setSearch] = useState("");

  async function fetchData() {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/users?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
      );
      const response = await res.json();
      setUser(response.data);
      setPagination(response.pagination);
    } catch (error) {
      toast.error("Error fetch data", { description: error.message });
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchData();
  }, [page, limit, search]);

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
      const res = await fetch(`/api/users/${selectedDelete.id}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (!res.ok) {
        throw result;
      }
      toast.success("User Deleted");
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
          title="USERS"
          desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers"
          showSearch
          createTo="/master/users/create"
          search={search}
          setSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          limit={limit}
          setLimit={(value) => {
            setLimit(Number(value));
            setPage(1);
          }}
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
                  <TableCell>{e.role.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Button variant="ghost" onClick={() => confirmDelete(e)}>
                        <IconTrash />
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() =>
                          router.push(`/master/users/edit/${e.id}`)
                        }
                      >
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

      <div className="flex justify-end items-center gap-2 mt-5">
        <Button
          variant="outline"
          size="sm"
          disabled={!pagination.hasPrevious}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>

        <span className="text-sm">Page {page}</span>

        <Button
          variant="outline"
          size="sm"
          disabled={!pagination.hasNext}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>

      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CONFIRM DELETE</DialogTitle>
          </DialogHeader>

          <div>
            <p className="text-sm">
              Are you sure you want to delete this user?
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
