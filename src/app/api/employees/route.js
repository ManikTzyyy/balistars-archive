import {
  getEmployees,
  createEmployees,
} from "@/repositories/employee.repository";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10),
    );
    const search = searchParams.get("search") || "";

    const result = await getEmployees({
      page,
      limit,
      search,
    });

    return Response.json({
      success: true,
      message: "Employees retrieved successfully",
      ...result,
    });
  } catch (error) {
    console.error("Get employees error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to retrieve employees",
      },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const data = await createEmployees(body);
    return Response.json(
      {
        success: true,
        message: "Employee created successfully",
        data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create employee Error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to create employees",
      },
      { status: 500 },
    );
  }
}
