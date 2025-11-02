"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Eye, Loader2, Upload, X, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

interface Brand {
  _id: string;
  name: string;
}

interface Category {
  _id: string;
  name: string;
}

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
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
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",
  });

  const [tempInputs, setTempInputs] = useState({
    image: "",
    video: "",
    feature: "",
    tag: "",
    specKey: "",
    specValue: "",
  });

  useEffect(() => {
    fetchBrands();
    fetchCategories();
  }, []);

  // Auto-generate slug from name
  useEffect(() => {
    if (formData.name && !formData.slug) {
      const slug = formData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  }, [formData.name]);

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

    setLoading(true);

    try {
      const body = {
        ...formData,
        price: parseFloat(formData.price),
        comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : undefined,
        stock: parseInt(formData.stock),
        seo: {
          title: formData.seoTitle || formData.name,
          description: formData.seoDescription || formData.description,
          keywords: formData.seoKeywords.split(",").map((k) => k.trim()).filter(Boolean),
          slug: formData.slug,
        },
      };

      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        toast.success("Product created successfully!");
        router.push("/admin/products");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to create product");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  const addImage = () => {
    if (tempInputs.image.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, tempInputs.image.trim()],
      }));
      setTempInputs((prev) => ({ ...prev, image: "" }));
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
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

  const steps = [
    { number: 1, title: "Basic Info", description: "Product details" },
    { number: 2, title: "Media", description: "Images & videos" },
    { number: 3, title: "Specifications", description: "Features & specs" },
    { number: 4, title: "SEO & Publish", description: "Optimization" },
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
            <h1 className="text-3xl font-bold">Create New Product</h1>
            <p className="text-muted-foreground">
              Add a new product to your inventory
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.push("/admin/products")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Save className="mr-2 h-4 w-4" />
            Create Product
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
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step.number
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="step-1">Basic Info</TabsTrigger>
            <TabsTrigger value="step-2">Media</TabsTrigger>
            <TabsTrigger value="step-3">Specifications</TabsTrigger>
            <TabsTrigger value="step-4">SEO & Publish</TabsTrigger>
          </TabsList>

          {/* Step 1: Basic Info */}
          <TabsContent value="step-1" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
                <CardDescription>Enter the basic details about your product</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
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
                    <p className="text-xs text-muted-foreground">
                      Auto-generated from product name
                    </p>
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
                      Price ($) <span className="text-destructive">*</span>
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
                    <Label htmlFor="comparePrice">Compare Price ($)</Label>
                    <Input
                      id="comparePrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.comparePrice}
                      onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      Original price for discount calculation
                    </p>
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

          {/* Step 2: Media */}
          <TabsContent value="step-2" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Images</CardTitle>
                <CardDescription>
                  Add high-quality images of your product (recommended: 1000x1000px)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter image URL or upload via Cloudinary"
                    value={tempInputs.image}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, image: e.target.value })
                    }
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addImage())}
                  />
                  <Button type="button" onClick={addImage}>
                    <Upload className="mr-2 h-4 w-4" />
                    Add
                  </Button>
                </div>

                {formData.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image}
                          alt={`Product ${index + 1}`}
                          className="w-full h-40 object-cover rounded border"
                        />
                        <div className="absolute top-2 left-2">
                          {index === 0 && (
                            <Badge className="bg-primary">Primary</Badge>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeImage(index)}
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
                <CardTitle>Product Videos</CardTitle>
                <CardDescription>
                  Add YouTube, Vimeo, or direct video URLs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={tempInputs.video}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, video: e.target.value })
                    }
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addVideo())}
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
                        className="flex items-center gap-2 p-3 border rounded"
                      >
                        <GripVertical className="h-4 w-4 text-muted-foreground" />
                        <span className="flex-1 text-sm truncate">{video}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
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
                Next: Specifications
              </Button>
            </div>
          </TabsContent>

          {/* Step 3: Specifications */}
          <TabsContent value="step-3" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Specifications</CardTitle>
                <CardDescription>
                  Add technical specifications and details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Key (e.g., Processor)"
                    value={tempInputs.specKey}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, specKey: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Value (e.g., Intel i7)"
                    value={tempInputs.specValue}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, specValue: e.target.value })
                    }
                    onKeyPress={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addSpecification())
                    }
                  />
                  <Button type="button" onClick={addSpecification}>
                    Add
                  </Button>
                </div>

                {Object.entries(formData.specifications).length > 0 && (
                  <div className="space-y-2">
                    {Object.entries(formData.specifications).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center gap-2 p-3 border rounded"
                      >
                        <span className="font-medium min-w-[150px]">{key}:</span>
                        <span className="flex-1">{value}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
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
                <CardTitle>Key Features</CardTitle>
                <CardDescription>
                  Highlight the main features of your product
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter a feature..."
                    value={tempInputs.feature}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, feature: e.target.value })
                    }
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                  />
                  <Button type="button" onClick={addFeature}>
                    Add
                  </Button>
                </div>

                {formData.features.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="gap-2 py-2 px-3">
                        {feature}
                        <X
                          className="h-3 w-3 cursor-pointer hover:text-destructive"
                          onClick={() => removeFeature(index)}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Tags</CardTitle>
                <CardDescription>
                  Add tags to improve search and filtering
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter a tag..."
                    value={tempInputs.tag}
                    onChange={(e) =>
                      setTempInputs({ ...tempInputs, tag: e.target.value })
                    }
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                  />
                  <Button type="button" onClick={addTag}>
                    Add
                  </Button>
                </div>

                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <Badge key={index} className="gap-2 py-2 px-3">
                        {tag}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => removeTag(index)}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(2)}>
                Previous
              </Button>
              <Button type="button" onClick={() => setCurrentStep(4)}>
                Next: SEO & Publish
              </Button>
            </div>
          </TabsContent>

          {/* Step 4: SEO & Publish */}
          <TabsContent value="step-4" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Search Engine Optimization</CardTitle>
                <CardDescription>
                  Optimize your product for search engines
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="seoTitle">SEO Title</Label>
                  <Input
                    id="seoTitle"
                    placeholder="Leave empty to use product name"
                    value={formData.seoTitle}
                    onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seoDescription">SEO Description</Label>
                  <Textarea
                    id="seoDescription"
                    placeholder="Leave empty to use product description"
                    value={formData.seoDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, seoDescription: e.target.value })
                    }
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seoKeywords">SEO Keywords</Label>
                  <Input
                    id="seoKeywords"
                    placeholder="keyword1, keyword2, keyword3"
                    value={formData.seoKeywords}
                    onChange={(e) =>
                      setFormData({ ...formData, seoKeywords: e.target.value })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Separate keywords with commas
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
                <CardDescription>
                  Review your product before publishing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    {formData.images[0] && (
                      <img
                        src={formData.images[0]}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded border"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{formData.name || "Product Name"}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {formData.description || "Product description"}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge>{formData.brand || "Brand"}</Badge>
                        <Badge variant="outline">{formData.category || "Category"}</Badge>
                        {formData.featured && <Badge variant="secondary">Featured</Badge>}
                        {formData.trending && <Badge variant="secondary">Trending</Badge>}
                      </div>
                      <div className="mt-2">
                        <span className="text-2xl font-bold">
                          ${formData.price || "0.00"}
                        </span>
                        {formData.comparePrice && (
                          <span className="ml-2 text-sm line-through text-muted-foreground">
                            ${formData.comparePrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => setCurrentStep(3)}>
                Previous
              </Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <Save className="mr-2 h-4 w-4" />
                Create Product
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
