import { editUser } from "@/services/user.services";
import { deleteUsers, getUserById } from "@/repositories/user.repository";
import { validateUpdateUser } from "@/services/user.services";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const error = validateUpdateUser(body);

    if (error) {
      return Response.json({ success: false, message: error }, { status: 400 });
    }

    const data = await editUser(id, body);

    if (!data) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return Response.json(
      {
        success: true,
        message: "User updated successfully",
        data,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update user error:", error);

    const code = error.code || error.cause?.code;

    if (code === "23505") {
      return Response.json(
        { success: false, message: "Username already exists" },
        { status: 409 },
      );
    }

    return Response.json(
      { success: false, message: "Failed to update user" },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    const data = await deleteUsers(id);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "User deleted successfully",
      data,
    });
  } catch (error) {
    console.error("delete user error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to delete user",
      },
      { status: 500 },
    );
  }
}

export async function GET(req, { params }) {
  try {
    const { id } = await params;

    const data = await getUserById(id);

    if (!data) {
      return Response.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 },
      );
    }

    return Response.json({
      success: true,
      message: "User found",
      data,
    });
  } catch (error) {
    console.error("get user error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to find user",
      },
      { status: 500 },
    );
  }
}
