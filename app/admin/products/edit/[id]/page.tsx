"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Save, Loader2, X, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { CloudinaryUploader } from "@/components/CloudinaryUploader";

type VariantStatus = "active" | "inactive" | "out-of-stock";

interface Brand {
  _id: string;
  name: string;
}

interface Category {
  _id: string;
  name: string;
}

interface VariantFormState {
  id: string;
  name: string;
  sku: string;
  price: string;
  comparePrice: string;
  stock: string;
  status: VariantStatus;
  images: string[];
  attributes: Record<string, string>;
}

interface VariantTempInputs {
  image: string;
  attrKey: string;
  attrValue: string;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  stock: number;
  sku?: string;
  brand: string;
  category: string;
  subcategory?: string;
  images: string[];
  videos?: string[];
  specifications?: Record<string, string>;
  features?: string[];
  tags?: string[];
  status: "active" | "inactive" | "discontinued";
  featured?: boolean;
  trending?: boolean;
  freeShipping?: boolean;
  shippingCost?: number;
  hasVariants?: boolean;
  defaultVariant?: string;
  variants?: Array<{
    name: string;
    sku: string;
    price: number;
    comparePrice?: number;
    stock: number;
    images: string[];
    attributes: Record<string, string>;
    status: VariantStatus;
  }>;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
}

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [productId, setProductId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    comparePrice: "",
    stock: "",
    sku: "",
    brand: "",
    category: "",
    subcategory: "",
    images: [] as string[],
    videos: [] as string[],
    specifications: {} as Record<string, string>,
    features: [] as string[],
    tags: [] as string[],
    status: "active" as "active" | "inactive" | "discontinued",
    featured: false,
    trending: false,
    freeShipping: false,
    shippingCost: "50",
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",
  });

  const [tempInputs, setTempInputs] = useState({
    video: "",
    feature: "",
    tag: "",
    specKey: "",
    specValue: "",
  });

  const [hasVariants, setHasVariants] = useState(false);
  const [variants, setVariants] = useState<VariantFormState[]>([]);
  const [variantTempInputs, setVariantTempInputs] = useState<Record<string, VariantTempInputs>>({});
  const [defaultVariantId, setDefaultVariantId] = useState("");

  useEffect(() => {
    params.then((p) => {
      setProductId(p.id);
      fetchProduct(p.id);
    });
    fetchBrands();
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProduct = async (id: string) => {
    try {
      const response = await fetch(`/api/products?_id=${id}`);
      const data = await response.json();

      if (response.ok && data.products && data.products.length > 0) {
        const product: Product = data.products[0];
        setFormData({
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price.toString(),
          comparePrice: product.comparePrice?.toString() || "",
          stock: product.stock.toString(),
          sku: product.sku || "",
          brand: product.brand,
          category: product.category,
          subcategory: product.subcategory || "",
          images: product.images || [],
          videos: product.videos || [],
          specifications: product.specifications || {},
          features: product.features || [],
          tags: product.tags || [],
          status: product.status,
          featured: product.featured || false,
          trending: product.trending || false,
          freeShipping: product.freeShipping || false,
          shippingCost: product.shippingCost?.toString() || "",
          seoTitle: product.seo?.title || "",
          seoDescription: product.seo?.description || "",
          seoKeywords: product.seo?.keywords?.join(", ") || "",
        });

        // Load variants if they exist
        if (product.hasVariants && product.variants && product.variants.length > 0) {
          setHasVariants(true);
          const loadedVariants: VariantFormState[] = product.variants.map((v) => ({
            id: crypto.randomUUID(),
            name: v.name,
            sku: v.sku,
            price: v.price.toString(),
            comparePrice: v.comparePrice?.toString() || "",
            stock: v.stock.toString(),
            status: v.status,
            images: v.images || [],
            attributes: v.attributes || {},
          }));
          setVariants(loadedVariants);

          // Set default variant
          const defaultVariant = loadedVariants.find(v => v.sku === product.defaultVariant);
          if (defaultVariant) {
            setDefaultVariantId(defaultVariant.id);
          }

          // Initialize temp inputs for each variant
          const tempInputs: Record<string, VariantTempInputs> = {};
          loadedVariants.forEach(v => {
            tempInputs[v.id] = { image: "", attrKey: "", attrValue: "" };
          });
          setVariantTempInputs(tempInputs);
        }
      } else {
        toast.error("Product not found");
        router.push("/admin/products");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("Failed to load product");
      router.push("/admin/products");
    } finally {
      setLoadingProduct(false);
    }
  };

  const fetchBrands = async () => {
    try {
      const response = await fetch("/api/brands");
      const data = await response.json();
      if (response.ok) setBrands(data.brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      const data = await response.json();
      if (response.ok) setCategories(data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.brand || !formData.category || !formData.price || !formData.stock) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (hasVariants) {
      if (variants.length === 0) {
        toast.error("Add at least one variant before saving");
        return;
      }

      if (!defaultVariantId || !variants.some((variant) => variant.id === defaultVariantId)) {
        toast.error("Please select a default variant");
        return;
      }
    }

    setLoading(true);

    try {
      const priceInput = formData.price.trim();
      const stockInput = formData.stock.trim();
      const comparePriceInput = formData.comparePrice.trim();

      const price = parseFloat(priceInput);
      const stock = parseInt(stockInput, 10);
      const comparePrice = comparePriceInput ? parseFloat(comparePriceInput) : undefined;

      if (
        Number.isNaN(price) ||
        Number.isNaN(stock) ||
        (comparePriceInput && Number.isNaN(comparePrice))
      ) {
        toast.error("Please provide valid numeric values for price and stock");
        return;
      }

      let sanitizedVariants: Array<{
        name: string;
        sku: string;
        price: number;
        comparePrice?: number;
        stock: number;
        images: string[];
        attributes: Record<string, string>;
        status: VariantStatus;
      }> = [];
      let defaultVariantSku: string | undefined;

      if (hasVariants) {
        const defaultVariant = variants.find((variant) => variant.id === defaultVariantId);

        if (!defaultVariant) {
          toast.error("Please select a default variant");
          return;
        }

        const hasInvalidVariant = variants.some((variant) => {
          const variantPrice = parseFloat(variant.price.trim());
          const variantStock = parseInt(variant.stock.trim(), 10);
          const variantCompare = variant.comparePrice
            ? parseFloat(variant.comparePrice.trim())
            : undefined;

          return (
            !variant.name.trim() ||
            !variant.sku.trim() ||
            Number.isNaN(variantPrice) ||
            Number.isNaN(variantStock) ||
            (variant.comparePrice && Number.isNaN(variantCompare))
          );
        });

        if (hasInvalidVariant) {
          toast.error("Please complete name, SKU, price, and stock for every variant");
          return;
        }

        sanitizedVariants = variants.map((variant) => {
          const variantPrice = parseFloat(variant.price.trim());
          const variantCompare = variant.comparePrice
            ? parseFloat(variant.comparePrice.trim())
            : undefined;
          const variantStock = parseInt(variant.stock.trim(), 10);

          const attributes = Object.fromEntries(
            Object.entries(variant.attributes)
              .map(([key, value]) => [key.trim(), value.trim()])
              .filter(([key, value]) => key && value)
          );

          return {
            name: variant.name.trim(),
            sku: variant.sku.trim(),
            price: variantPrice,
            comparePrice: variantCompare,
            stock: variantStock,
            images: variant.images.map((img) => img.trim()).filter(Boolean),
            attributes,
            status: variant.status,
          };
        });

        defaultVariantSku = defaultVariant.sku;
      }

      const specifications = Object.fromEntries(
        Object.entries(formData.specifications)
          .map(([key, value]) => [key.trim(), value.trim()])
          .filter(([key, value]) => key && value)
      );

      const features = formData.features.map((feature) => feature.trim()).filter(Boolean);
      const tags = formData.tags.map((tag) => tag.trim()).filter(Boolean);
      const images = formData.images.map((image) => image.trim()).filter(Boolean);
      const videos = formData.videos.map((video) => video.trim()).filter(Boolean);
      const subcategory = formData.subcategory.trim();
      const sku = formData.sku.trim();

      const body = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        description: formData.description,
        brand: formData.brand,
        category: formData.category,
        subcategory: subcategory || undefined,
        price,
        comparePrice,
        stock,
        sku: sku || undefined,
        images,
        videos,
        specifications,
        features,
        tags,
        status: formData.status,
        featured: formData.featured,
        trending: formData.trending,
        hasVariants,
        defaultVariant: hasVariants ? defaultVariantSku : undefined,
        variants: sanitizedVariants,
        seo: {
          title: formData.seoTitle || formData.name,
          description: formData.seoDescription || formData.description,
          keywords: formData.seoKeywords.split(",").map((k) => k.trim()).filter(Boolean),
          slug: formData.slug,
        },
      };

      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        toast.success("Product updated successfully!");
        router.push("/admin/products");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to update product");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Product deleted successfully");
        router.push("/admin/products");
      } else {
        toast.error("Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  const addVideo = () => {
    if (tempInputs.video.trim()) {
      setFormData((prev) => ({
        ...prev,
        videos: [...prev.videos, tempInputs.video.trim()],
      }));
      setTempInputs((prev) => ({ ...prev, video: "" }));
    }
  };

  const removeVideo = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }));
  };

  const addFeature = () => {
    if (tempInputs.feature.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...prev.features, tempInputs.feature.trim()],
      }));
      setTempInputs((prev) => ({ ...prev, feature: "" }));
    }
  };

  const removeFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const addTag = () => {
    if (tempInputs.tag.trim()) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tempInputs.tag.trim()],
      }));
      setTempInputs((prev) => ({ ...prev, tag: "" }));
    }
  };

  const removeTag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  const addSpecification = () => {
    if (tempInputs.specKey.trim() && tempInputs.specValue.trim()) {
      setFormData((prev) => ({
        ...prev,
        specifications: {
          ...prev.specifications,
          [tempInputs.specKey.trim()]: tempInputs.specValue.trim(),
        },
      }));
      setTempInputs((prev) => ({ ...prev, specKey: "", specValue: "" }));
    }
  };

  const removeSpecification = (key: string) => {
    setFormData((prev) => {
      const newSpecs = { ...prev.specifications };
      delete newSpecs[key];
      return { ...prev, specifications: newSpecs };
    });
  };

  // Variant management functions
  const createVariantTemplate = (): VariantFormState => ({
    id: crypto.randomUUID(),
    name: "",
    sku: "",
    price: formData.price || "",
    comparePrice: formData.comparePrice || "",
    stock: formData.stock || "",
    status: "active",
    images: [...formData.images],
    attributes: {},
  });

  const handleVariantToggle = (checked: boolean) => {
    setHasVariants(checked);

    if (checked) {
      setVariants((prev) => {
        if (prev.length > 0) {
          return prev;
        }

        const initialVariant = createVariantTemplate();
        setVariantTempInputs({
          [initialVariant.id]: { image: "", attrKey: "", attrValue: "" },
        });
        setDefaultVariantId(initialVariant.id);
        return [initialVariant];
      });
    } else {
      setDefaultVariantId("");
      setVariants([]);
      setVariantTempInputs({});
    }
  };

  const addVariant = () => {
    const newVariant = createVariantTemplate();
    setVariants((prev) => [...prev, newVariant]);
    setVariantTempInputs((prev) => ({
      ...prev,
      [newVariant.id]: { image: "", attrKey: "", attrValue: "" },
    }));

    setDefaultVariantId((prevDefault) => prevDefault || newVariant.id);
  };

  const removeVariant = (variantId: string) => {
    setVariants((prev) => {
      const next = prev.filter((variant) => variant.id !== variantId);
      setDefaultVariantId((currentDefault) =>
        currentDefault === variantId ? next[0]?.id || "" : currentDefault
      );
      return next;
    });

    setVariantTempInputs((prev) => {
      const updated = { ...prev };
      delete updated[variantId];
      return updated;
    });
  };

  const handleVariantFieldChange = <Key extends keyof VariantFormState>(
    variantId: string,
    field: Key,
    value: VariantFormState[Key]
  ) => {
    if (field === "id") return;

    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId
          ? { ...variant, [field]: value }
          : variant
      )
    );
  };

  const handleVariantTempInputChange = (
    variantId: string,
    field: keyof VariantTempInputs,
    value: string
  ) => {
    setVariantTempInputs((prev) => ({
      ...prev,
      [variantId]: {
        image: prev[variantId]?.image || "",
        attrKey: prev[variantId]?.attrKey || "",
        attrValue: prev[variantId]?.attrValue || "",
        [field]: value,
      },
    }));
  };

  const addVariantImage = (variantId: string) => {
    const imageUrl = variantTempInputs[variantId]?.image?.trim();
    if (!imageUrl) return;

    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId
          ? { ...variant, images: [...variant.images, imageUrl] }
          : variant
      )
    );

    setVariantTempInputs((prev) => ({
      ...prev,
      [variantId]: {
        ...(prev[variantId] || { attrKey: "", attrValue: "" }),
        image: "",
      },
    }));
  };

  const removeVariantImage = (variantId: string, index: number) => {
    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId
          ? {
              ...variant,
              images: variant.images.filter((_, imageIndex) => imageIndex !== index),
            }
          : variant
      )
    );
  };

  const addVariantAttribute = (variantId: string) => {
    const inputs = variantTempInputs[variantId];
    const attrKey = inputs?.attrKey?.trim();
    const attrValue = inputs?.attrValue?.trim();

    if (!attrKey || !attrValue) return;

    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId
          ? {
              ...variant,
              attributes: {
                ...variant.attributes,
                [attrKey]: attrValue,
              },
            }
          : variant
      )
    );

    setVariantTempInputs((prev) => ({
      ...prev,
      [variantId]: {
        ...(prev[variantId] || { image: "" }),
        attrKey: "",
        attrValue: "",
      },
    }));
  };

  const removeVariantAttribute = (variantId: string, attributeKey: string) => {
    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === variantId
          ? {
              ...variant,
              attributes: Object.fromEntries(
                Object.entries(variant.attributes).filter(([key]) => key !== attributeKey)
              ),
            }
          : variant
      )
    );
  };

  if (loadingProduct) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const steps = [
    { number: 1, title: "Basic Info", description: "Product details" },
    { number: 2, title: "Media", description: "Images & videos" },
    { number: 3, title: "Variants", description: "Product options" },
    { number: 4, title: "Specifications", description: "Features & specs" },
    { number: 5, title: "SEO & Save", description: "Optimization" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Edit Product</h1>
            <p className="text-muted-foreground">Update product information</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
          <Button variant="outline" onClick={() => router.push("/admin/products")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold cursor-pointer ${
                      currentStep >= step.number
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                    onClick={() => setCurrentStep(step.number)}
                  >
                    {step.number}
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-sm font-medium">{step.title}</div>
                    <div className="text-xs text-muted-foreground">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 ${
                      currentStep > step.number ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit}>
        <Tabs value={`step-${currentStep}`} onValueChange={(v) => setCurrentStep(parseInt(v.split("-")[1]))}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="step-1">Basic Info</TabsTrigger>
            <TabsTrigger value="step-2">Media</TabsTrigger>
            <TabsTrigger value="step-3">Variants</TabsTrigger>
            <TabsTrigger value="step-4">Specifications</TabsTrigger>
            <TabsTrigger value="step-5">SEO & Save</TabsTrigger>
          </TabsList>

          {/* Reuse same tab content as new product page but with populated data */}
          {/* For brevity, I'll include only essential differences */}
          
          <TabsContent value="step-1" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
                <CardDescription>Update the basic details about your product</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Same form fields as new product page */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Product Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g., Dell XPS 13 Laptop"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="slug">
                      URL Slug <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="slug"
                      placeholder="dell-xps-13-laptop"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your product in detail..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={5}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="brand">
                      Brand <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.brand}
                      onValueChange={(value) => setFormData({ ...formData, brand: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {brands.map((brand) => (
                          <SelectItem key={brand._id} value={brand.name}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">
                      Category <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category._id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="price">
                      Price (₹) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comparePrice">Compare Price (₹)</Label>
                    <Input
                      id="comparePrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.comparePrice}
                      onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stock">
                      Stock Quantity <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="stock"
                      type="number"
                      placeholder="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      placeholder="PROD-001"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) =>
                        setFormData({ ...formData, status: value as typeof formData.status })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="discontinued">Discontinued</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center gap-8">
                  <div className="flex items-center space-x-3">
                    <Switch
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, featured: checked })
                      }
                    />
                    <Label htmlFor="featured" className="cursor-pointer">
                      <div className="font-medium">Featured Product</div>
                      <div className="text-xs text-muted-foreground">
                        Show on homepage
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Switch
                      id="trending"
                      checked={formData.trending}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, trending: checked })
                      }
                    />
                    <Label htmlFor="trending" className="cursor-pointer">
                      <div className="font-medium">Trending Product</div>
                      <div className="text-xs text-muted-foreground">
                        Mark as trending
                      </div>
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button type="button" onClick={() => setCurrentStep(2)}>
                Next: Media
              </Button>
            </div>
          </TabsContent>

          {/* Media Tab */}
          <TabsContent value="step-2" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Images</CardTitle>
                <CardDescription>
                  Upload product images using Cloudinary. The first image will be the primary image.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <CloudinaryUploader
                  images={formData.images}
                  onImagesChange={(newImages) => {
                    setFormData((prev) => ({ ...prev, images: newImages }));
                  }}
                  maxImages={10}
                  multiple={true}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Videos</CardTitle>
                <CardDescription>
                  Add video URLs (YouTube, Vimeo, or direct links)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Video URL"
                    value={tempInputs.video}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, video: e.target.value })
                    }
                  />
                  <Button type="button" onClick={addVideo}>
                    Add
                  </Button>
                </div>
                {formData.videos.length > 0 && (
                  <div className="space-y-2">
                    {formData.videos.map((video, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-3 rounded-lg border"
                      >
                        <span className="flex-1 text-sm truncate">{video}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeVideo(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(1)}>
                Previous
              </Button>
              <Button type="button" onClick={() => setCurrentStep(3)}>
                Next: Variants
              </Button>
            </div>
          </TabsContent>

          {/* Variants Tab */}
          <TabsContent value="step-3" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Variants</CardTitle>
                <CardDescription>
                  Enable variants to offer different options (colors, sizes, configurations) with unique pricing and inventory
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <div className="font-medium">Enable Product Variants</div>
                    <p className="text-sm text-muted-foreground">
                      Allow multiple configurations for this product
                    </p>
                  </div>
                  <Switch checked={hasVariants} onCheckedChange={handleVariantToggle} />
                </div>

                {!hasVariants && (
                  <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    The base product price, stock, and images will be used when variants are disabled.
                  </div>
                )}

                {hasVariants && (
                  <div className="space-y-6">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="font-medium">Variants</div>
                        <p className="text-sm text-muted-foreground">
                          Create variant combinations. The selected default variant will appear first in listings.
                        </p>
                      </div>
                      <Button type="button" onClick={addVariant}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Variant
                      </Button>
                    </div>

                    {variants.length > 0 && (
                      <RadioGroup
                        value={defaultVariantId}
                        onValueChange={setDefaultVariantId}
                        className="space-y-4"
                      >
                        {variants.map((variant, index) => {
                          const tempVariantInputs =
                            variantTempInputs[variant.id] || {
                              image: "",
                              attrKey: "",
                              attrValue: "",
                            };

                          return (
                            <div key={variant.id} className="rounded-lg border">
                              <div className="flex flex-col gap-3 border-b bg-muted/50 px-4 py-3 md:flex-row md:items-center md:justify-between">
                                <label
                                  htmlFor={`variant-default-${variant.id}`}
                                  className="flex cursor-pointer items-center gap-3"
                                >
                                  <RadioGroupItem
                                    value={variant.id}
                                    id={`variant-default-${variant.id}`}
                                  />
                                  <div>
                                    <div className="font-semibold">
                                      {variant.name || `Variant ${index + 1}`}
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                      Set as default option
                                    </p>
                                  </div>
                                </label>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeVariant(variant.id)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>

                              <div className="space-y-6 p-4">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                  <div className="space-y-2">
                                    <Label>Variant Name *</Label>
                                    <Input
                                      placeholder="e.g., MacBook Pro 14-inch Space Gray"
                                      value={variant.name}
                                      onChange={(e) =>
                                        handleVariantFieldChange(variant.id, "name", e.target.value)
                                      }
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>SKU *</Label>
                                    <Input
                                      placeholder="e.g., MBP-14-SG"
                                      value={variant.sku}
                                      onChange={(e) =>
                                        handleVariantFieldChange(variant.id, "sku", e.target.value)
                                      }
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                  <div className="space-y-2">
                                    <Label>Price (₹) *</Label>
                                    <Input
                                      type="number"
                                      step="0.01"
                                      placeholder="0.00"
                                      value={variant.price}
                                      onChange={(e) =>
                                        handleVariantFieldChange(variant.id, "price", e.target.value)
                                      }
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Compare Price (₹)</Label>
                                    <Input
                                      type="number"
                                      step="0.01"
                                      placeholder="0.00"
                                      value={variant.comparePrice}
                                      onChange={(e) =>
                                        handleVariantFieldChange(
                                          variant.id,
                                          "comparePrice",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Stock *</Label>
                                    <Input
                                      type="number"
                                      placeholder="0"
                                      value={variant.stock}
                                      onChange={(e) =>
                                        handleVariantFieldChange(variant.id, "stock", e.target.value)
                                      }
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Label>Status</Label>
                                  <Select
                                    value={variant.status}
                                    onValueChange={(value: VariantStatus) =>
                                      handleVariantFieldChange(variant.id, "status", value)
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="active">Active</SelectItem>
                                      <SelectItem value="inactive">Inactive</SelectItem>
                                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <Separator />

                                <div className="space-y-3">
                                  <Label className="text-base">Variant Images</Label>
                                  <div className="flex gap-2">
                                    <Input
                                      placeholder="Image URL"
                                      value={tempVariantInputs.image}
                                      onChange={(e) =>
                                        handleVariantTempInputChange(
                                          variant.id,
                                          "image",
                                          e.target.value
                                        )
                                      }
                                    />
                                    <Button
                                      type="button"
                                      onClick={() => addVariantImage(variant.id)}
                                    >
                                      Add
                                    </Button>
                                  </div>
                                  {variant.images.length > 0 && (
                                    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                                      {variant.images.map((img, imgIndex) => (
                                        <div
                                          key={imgIndex}
                                          className="group relative aspect-square overflow-hidden rounded-lg border"
                                        >
                                          <Image
                                            src={img}
                                            alt={`Variant ${index + 1} - ${imgIndex + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                          />
                                          <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            className="absolute right-1 top-1 h-6 w-6 opacity-0 transition-opacity group-hover:opacity-100"
                                            onClick={() =>
                                              removeVariantImage(variant.id, imgIndex)
                                            }
                                          >
                                            <X className="h-4 w-4" />
                                          </Button>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>

                                <Separator />

                                <div className="space-y-3">
                                  <Label className="text-base">Attributes</Label>
                                  <div className="flex gap-2">
                                    <Input
                                      placeholder="Attribute name (e.g., Color)"
                                      value={tempVariantInputs.attrKey}
                                      onChange={(e) =>
                                        handleVariantTempInputChange(
                                          variant.id,
                                          "attrKey",
                                          e.target.value
                                        )
                                      }
                                    />
                                    <Input
                                      placeholder="Value (e.g., Space Gray)"
                                      value={tempVariantInputs.attrValue}
                                      onChange={(e) =>
                                        handleVariantTempInputChange(
                                          variant.id,
                                          "attrValue",
                                          e.target.value
                                        )
                                      }
                                    />
                                    <Button
                                      type="button"
                                      onClick={() => addVariantAttribute(variant.id)}
                                    >
                                      Add
                                    </Button>
                                  </div>
                                  {Object.keys(variant.attributes).length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                      {Object.entries(variant.attributes).map(([key, value]) => (
                                        <Badge
                                          key={key}
                                          variant="secondary"
                                          className="gap-1 pr-1"
                                        >
                                          <span className="font-semibold">{key}:</span> {value}
                                          <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="h-4 w-4 hover:bg-transparent"
                                            onClick={() =>
                                              removeVariantAttribute(variant.id, key)
                                            }
                                          >
                                            <X className="h-3 w-3" />
                                          </Button>
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </RadioGroup>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(2)}>
                Previous
              </Button>
              <Button type="button" onClick={() => setCurrentStep(4)}>
                Next: Specifications
              </Button>
            </div>
          </TabsContent>

          {/* Specifications Tab */}
          <TabsContent value="step-4" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Features</CardTitle>
                <CardDescription>List key product features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a feature"
                    value={tempInputs.feature}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, feature: e.target.value })
                    }
                  />
                  <Button type="button" onClick={addFeature}>
                    Add
                  </Button>
                </div>
                {formData.features.length > 0 && (
                  <div className="space-y-2">
                    {formData.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-3 rounded-lg border"
                      >
                        <span className="flex-1 text-sm">{feature}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFeature(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
                <CardDescription>Add technical specifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Spec name (e.g., Processor)"
                    value={tempInputs.specKey}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, specKey: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Value (e.g., Intel Core i7)"
                    value={tempInputs.specValue}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, specValue: e.target.value })
                    }
                  />
                  <Button type="button" onClick={addSpecification}>
                    Add
                  </Button>
                </div>
                {Object.keys(formData.specifications).length > 0 && (
                  <div className="space-y-2">
                    {Object.entries(formData.specifications).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center gap-2 p-3 rounded-lg border"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium">{key}</div>
                          <div className="text-sm text-muted-foreground">{value}</div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSpecification(key)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
                <CardDescription>Add searchable tags</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a tag"
                    value={tempInputs.tag}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, tag: e.target.value })
                    }
                  />
                  <Button type="button" onClick={addTag}>
                    Add
                  </Button>
                </div>
                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="gap-1 pr-1"
                      >
                        {tag}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 hover:bg-transparent"
                          onClick={() => removeTag(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(3)}>
                Previous
              </Button>
              <Button type="button" onClick={() => setCurrentStep(5)}>
                Next: SEO & Save
              </Button>
            </div>
          </TabsContent>

          {/* SEO & Save Tab */}
          <TabsContent value="step-5" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>SEO Settings</CardTitle>
                <CardDescription>Optimize your product for search engines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="seoTitle">SEO Title</Label>
                  <Input
                    id="seoTitle"
                    placeholder="Custom title for search engines"
                    value={formData.seoTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, seoTitle: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seoDescription">SEO Description</Label>
                  <Textarea
                    id="seoDescription"
                    placeholder="Custom description for search engines"
                    value={formData.seoDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, seoDescription: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seoKeywords">Keywords (comma-separated)</Label>
                  <Input
                    id="seoKeywords"
                    placeholder="laptop, computer, tech"
                    value={formData.seoKeywords}
                    onChange={(e) =>
                      setFormData({ ...formData, seoKeywords: e.target.value })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(4)}>
                Previous
              </Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
