import {
  getDepartments,
  createDepartment,
} from "@/repositories/departmnet.repository";

export async function GET() {
  try {
    const data = await getDepartments();
    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get departments error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to retrieve departments",
      },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const data = await createDepartment(body);
    return Response.json(
      {
        success: true,
        message: "Department created successfully",
        data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create department Error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to create departments",
      },
      { status: 500 },
    );
  }
}
