import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Product } from "@/lib/models";
import { auth } from "@/lib/auth.config";

export async function GET(request: Request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const inStock = searchParams.get("inStock");
    const featured = searchParams.get("featured");
    const trending = searchParams.get("trending");
    const search = searchParams.get("search");
    const status = searchParams.get("status") || "active";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    // Build query
    const query: Record<string, unknown> = {};

    // Slug takes priority for single product lookup
    if (slug) {
      query.slug = slug;
    }

    // Only show active products for public, all for admin
    if (status && !slug) {
      query.status = status;
    }

    if (category && category !== "all") {
      query.category = category;
    }

    if (brand && brand !== "all") {
      query.brand = brand;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) (query.price as { $gte?: number; $lte?: number }).$gte = Number(minPrice);
      if (maxPrice) (query.price as { $gte?: number; $lte?: number }).$lte = Number(maxPrice);
    }

    if (inStock === "true") {
      query.stock = { $gt: 0 };
    }

    if (featured === "true") {
      query.featured = true;
    }

    if (trending === "true") {
      query.trending = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json({ 
      products, 
      count: products.length,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// Create new product (Admin only)
export async function POST(request: Request) {
  try {
    await connectToDatabase();

    // Check authentication
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Generate slug from name if not provided
    if (!body.slug) {
      body.slug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    // Check if slug already exists and make it unique
    let finalSlug = body.slug;
    let slugCounter = 1;
    let slugExists = await Product.findOne({ slug: finalSlug });

    while (slugExists) {
      slugCounter++;
      finalSlug = `${body.slug}-${slugCounter}`;
      slugExists = await Product.findOne({ slug: finalSlug });
    }

    body.slug = finalSlug;

    // Set SEO slug
    if (!body.seo) {
      body.seo = {};
    }
    body.seo.slug = body.slug;

    // Validate variants if enabled
    if (body.hasVariants) {
      if (!body.variants || body.variants.length === 0) {
        return NextResponse.json(
          { error: "Products with variants enabled must have at least one variant" },
          { status: 400 }
        );
      }

      if (!body.defaultVariant) {
        return NextResponse.json(
          { error: "Products with variants enabled must specify a default variant SKU" },
          { status: 400 }
        );
      }

      const defaultVariantExists = body.variants.some(
        (variant: { sku: string }) => variant.sku === body.defaultVariant
      );

      if (!defaultVariantExists) {
        return NextResponse.json(
          { error: "Default variant SKU does not match any variant in the list" },
          { status: 400 }
        );
      }
    }

    const product = await Product.create(body);

    return NextResponse.json({ product }, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 500 }
    );
  }
}
