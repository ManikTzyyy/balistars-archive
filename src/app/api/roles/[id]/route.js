import { updateRoles, deleteRoles } from "@/repositories/role.repository";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const data = await updateRoles(id, body);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Role not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Role updated successfully",
      data,
    });
  } catch (error) {
    console.error("Update role error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to update role",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    const data = await deleteRoles(id);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "Role not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "Role deleted successfully",
      data,
    });
  } catch (error) {
    console.error("delete role error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to delete role",
      },
      { status: 500 },
    );
  }
}
