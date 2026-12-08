import { updateEmployees, deleteEmployees } from "@/repositories/employee.repository";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const data = await updateEmployees(id, body);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Employee not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Employee updated successfully",
      data,
    });
  } catch (error) {
    console.error("Update Employee error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to update Employee",
      },
      { status: 500 },
    );
  }
}


export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    const data = await deleteEmployees(id);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Employee not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Employee deleted successfully",
      data,
    });
  } catch (error) {
    console.error("delete Employee error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to delete Employee",
      },
      { status: 500 },
    );
  }
}
