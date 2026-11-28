import { getRoles, createRoles } from "@/repositories/role.repository";

export async function GET() {
  try {
    const data = await getRoles();
    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get roles error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to retrieve roles",
      },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const data = await createRoles(body);
    return Response.json(
      {
        success: true,
        message: "Role created successfully",
        data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create Role Error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to create roles",
      },
      { status: 500 },
    );
  }
}
