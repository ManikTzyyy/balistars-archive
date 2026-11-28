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

export default function DepartmentPage() {
  return (
    <>
      <div className="mb-8">
        <Header
          title="DEPARTMENTS"
          desc="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers"
        />
      </div>
      <div>
        <Table>
          <TableCaption>A list of user departments.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-5/6">Name</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="w-5/6">IT</TableCell>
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
