"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, X } from "lucide-react"
import { toast } from "sonner"

declare global {
  interface Window {
    cloudinary: any
  }
}

interface CloudinaryUploadWidgetProps {
  onUpload: (urls: string[]) => void
  maxFiles?: number
  currentImages?: string[]
  folder?: string
}

export function CloudinaryUploadWidget({
  onUpload,
  maxFiles = 10,
  currentImages = [],
  folder = "products"
}: CloudinaryUploadWidgetProps) {
  const widgetRef = useRef<any>(null)

  useEffect(() => {
    // Load Cloudinary widget script
    if (!window.cloudinary) {
      const script = document.createElement("script")
      script.src = "https://upload-widget.cloudinary.com/global/all.js"
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  const openWidget = () => {
    if (!window.cloudinary) {
      toast.error("Upload widget is still loading. Please try again in a moment.")
      return
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    if (!cloudName) {
      toast.error("Cloudinary configuration is missing")
      return
    }

    if (!widgetRef.current) {
      widgetRef.current = window.cloudinary.createUploadWidget(
        {
          cloudName,
          uploadPreset: "ml_default", // Use unsigned upload preset
          sources: ["local", "url", "camera"],
          multiple: true,
          maxFiles,
          folder,
          resourceType: "image",
          clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "gif"],
          maxFileSize: 10000000, // 10MB
          cropping: false,
          showSkipCropButton: true,
          croppingAspectRatio: 1,
          styles: {
            palette: {
              window: "#FFFFFF",
              windowBorder: "#90A0B3",
              tabIcon: "#0078FF",
              menuIcons: "#5A616A",
              textDark: "#000000",
              textLight: "#FFFFFF",
              link: "#0078FF",
              action: "#FF620C",
              inactiveTabIcon: "#0E2F5A",
              error: "#F44235",
              inProgress: "#0078FF",
              complete: "#20B832",
              sourceBg: "#E4EBF1"
            },
            fonts: {
              default: null,
              "'Poppins', sans-serif": {
                url: "https://fonts.googleapis.com/css?family=Poppins",
                active: true
              }
            }
          }
        },
        (error: any, result: any) => {
          if (error) {
            console.error("Upload error:", error)
            toast.error("Upload failed. Please try again.")
            return
          }

          if (result.event === "success") {
            const imageUrl = result.info.secure_url
            toast.success("Image uploaded successfully!")
            onUpload([...currentImages, imageUrl])
          }

          if (result.event === "close") {
            // Widget closed
          }
        }
      )
    }

    widgetRef.current.open()
  }

  const removeImage = (index: number) => {
    const newImages = currentImages.filter((_, i) => i !== index)
    onUpload(newImages)
    toast.info("Image removed")
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={openWidget}
          className="gap-2"
          disabled={currentImages.length >= maxFiles}
        >
          <Upload className="w-4 h-4" />
          Upload to Cloudinary
          {currentImages.length > 0 && ` (${currentImages.length}/${maxFiles})`}
        </Button>
        {currentImages.length >= maxFiles && (
          <span className="text-sm text-muted-foreground">Maximum files reached</span>
        )}
      </div>

      {/* Image Preview Grid */}
      {currentImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentImages.map((url, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg border-2 border-border overflow-hidden bg-secondary/20">
                <img
                  src={url}
                  alt={`Product image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2 h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                onClick={() => removeImage(index)}
              >
                <X className="w-4 h-4" />
              </Button>
              {index === 0 && (
                <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded shadow-lg">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        Supported formats: JPG, JPEG, PNG, WebP, GIF (Max 10MB per file)
      </p>
    </div>
  )
}
