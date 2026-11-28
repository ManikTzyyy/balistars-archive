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
import { IconPencil } from "@tabler/icons-react";
import { IconTrash } from "@tabler/icons-react";

export default function UserPage() {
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
          <TableCaption>A list of your users.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/3">Name</TableHead>
              <TableHead>User Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="w-1/3">Meita</TableCell>
              <TableCell>meitaaa</TableCell>
              <TableCell>Super Admin</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <IconTrash stroke={1} />
                  <IconPencil stroke={1} />
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </>
  );
}
