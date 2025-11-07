import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Brand } from "@/lib/models";
import { auth } from "@/lib/auth.config";

export async function GET() {
  try {
    await connectToDatabase();
    const brands = await Brand.find({}).sort({ order: 1, name: 1 });
    return NextResponse.json({ brands });
  } catch (error) {
    console.error("Error fetching brands:", error);
    return NextResponse.json(
      { error: "Failed to fetch brands" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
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

    // Validate required fields
    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // Check if slug already exists
    const existingBrand = await Brand.findOne({ slug: body.slug });
    if (existingBrand) {
      return NextResponse.json(
        { error: "A brand with this slug already exists" },
        { status: 409 }
      );
    }

    const brand = await Brand.create(body);

    return NextResponse.json({ brand }, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating brand:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create brand";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
