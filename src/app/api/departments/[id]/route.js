import {
  updateDepartment,
  deleteDepartment,
} from "@/repositories/departmnet.repository";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const data = await updateDepartment(id, body);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Department not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Department updated successfully",
      data,
    });
  } catch (error) {
    console.error("Update department error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to update department",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    const data = await deleteDepartment(id);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Department not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Department deleted successfully",
      data,
    });
  } catch (error) {
    console.error("delete department error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to delete department",
      },
      { status: 500 },
    );
  }
}
