import { getUsers } from "@/repositories/user.repository";
import { registerUser, validateUser } from "@/services/user.services";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10),
    );
    const search = searchParams.get("search") || "";

    const result = await getUsers({
      page,
      limit,
      search,
    });

    return Response.json({
      success: true,
      message: "Users retrieved successfully",
      ...result,
    });
  } catch (error) {
    console.error("Get users error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve users",
      },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    const error = validateUser(body);

    if (error) {
      const err = new Error(error);
      err.status = 400;
      throw err;
    }

    const data = await registerUser(body);

    return Response.json(
      {
        success: true,
        message: "User created successfully",
        data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create user error:", error);
    
    if (error.status === 400) {
      return Response.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 },
      );
    }

    const code = error.code || error.cause?.code;

    if (code === "23505") {
      return Response.json(
        {
          success: false,
          message: "Username already exists",
        },
        { status: 409 },
      );
    }

    return Response.json(
      {
        success: false,
        message: "Failed to create user",
      },
      { status: 500 },
    );
  }
}
