import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Brand } from "@/lib/models";
import { auth } from "@/lib/auth.config";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();

    // Check authentication
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id } = await context.params;

    // Check if brand exists
    const existingBrand = await Brand.findById(id);
    if (!existingBrand) {
      return NextResponse.json(
        { error: "Brand not found" },
        { status: 404 }
      );
    }

    // If slug is being changed, check if new slug already exists
    if (body.slug && body.slug !== existingBrand.slug) {
      const slugExists = await Brand.findOne({ slug: body.slug, _id: { $ne: id } });
      if (slugExists) {
        return NextResponse.json(
          { error: "A brand with this slug already exists" },
          { status: 409 }
        );
      }
    }

    const brand = await Brand.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    );

    return NextResponse.json({ brand });
  } catch (error: unknown) {
    console.error("Error updating brand:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update brand";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();

    // Check authentication
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;

    // Check if brand exists
    const brand = await Brand.findById(id);
    if (!brand) {
      return NextResponse.json(
        { error: "Brand not found" },
        { status: 404 }
      );
    }

    await Brand.findByIdAndDelete(id);

    return NextResponse.json({ message: "Brand deleted successfully" });
  } catch (error: unknown) {
    console.error("Error deleting brand:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to delete brand";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
