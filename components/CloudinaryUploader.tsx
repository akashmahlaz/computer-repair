"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, X, Loader2, Image as ImageIcon, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

interface CloudinaryUploaderProps {
  images: string[]
  onImagesChange: (images: string[]) => void
  maxImages?: number
  multiple?: boolean
}

export function CloudinaryUploader({
  images,
  onImagesChange,
  maxImages = 10,
  multiple = true,
}: CloudinaryUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({})
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Upload failed")
    }

    const data = await response.json()
    return data.url
  }

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return

    const fileArray = Array.from(files)
    
    if (images.length + fileArray.length > maxImages) {
      toast.error(`Maximum ${maxImages} images allowed`)
      return
    }

    setUploading(true)
    const uploadedUrls: string[] = []

    try {
      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i]
        const fileKey = file.name
        
        // Simulate progress
        setUploadProgress((prev) => ({ ...prev, [fileKey]: 0 }))
        
        const uploadPromise = uploadToCloudinary(file)
        
        // Simulate progress updates
        const progressInterval = setInterval(() => {
          setUploadProgress((prev) => ({
            ...prev,
            [fileKey]: Math.min((prev[fileKey] || 0) + 10, 90),
          }))
        }, 200)

        const url = await uploadPromise
        clearInterval(progressInterval)
        
        setUploadProgress((prev) => ({ ...prev, [fileKey]: 100 }))
        uploadedUrls.push(url)
        
        // Remove progress after a delay
        setTimeout(() => {
          setUploadProgress((prev) => {
            const newProgress = { ...prev }
            delete newProgress[fileKey]
            return newProgress
          })
        }, 1000)
      }

      onImagesChange([...images, ...uploadedUrls])
      toast.success(`${fileArray.length} image(s) uploaded successfully`)
    } catch (error) {
      console.error("Upload error:", error)
      toast.error(error instanceof Error ? error.message : "Failed to upload images")
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (uploading || images.length >= maxImages) return

    const files = e.dataTransfer.files
    handleFiles(files)
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)
    toast.success("Image removed")
  }

  const reorderImages = (fromIndex: number, toIndex: number) => {
    const newImages = [...images]
    const [removed] = newImages.splice(fromIndex, 1)
    newImages.splice(toIndex, 0, removed)
    onImagesChange(newImages)
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <Card
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !uploading && images.length < maxImages && fileInputRef.current?.click()}
        className={`border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
          dragActive
            ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
            : uploading || images.length >= maxImages
            ? "border-gray-300 bg-gray-50 dark:bg-gray-900 cursor-not-allowed opacity-50"
            : "border-gray-300 hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-gray-900"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept="image/*"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          disabled={uploading || images.length >= maxImages}
        />
        <div className="flex flex-col items-center gap-3">
          {uploading ? (
            <>
              <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
              <p className="text-sm font-medium">Uploading images...</p>
            </>
          ) : images.length >= maxImages ? (
            <>
              <AlertCircle className="h-12 w-12 text-orange-500" />
              <p className="text-sm font-medium">Maximum images reached</p>
              <p className="text-xs text-muted-foreground">
                Remove some images to upload more
              </p>
            </>
          ) : (
            <>
              <Upload className="h-12 w-12 text-gray-400" />
              <div>
                <p className="text-sm font-medium">
                  {dragActive ? "Drop images here" : "Drag & drop images here"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  or click to browse ({images.length}/{maxImages} uploaded)
                </p>
              </div>
              <Button type="button" variant="outline" size="sm">
                <ImageIcon className="h-4 w-4 mr-2" />
                Choose Files
              </Button>
            </>
          )}
        </div>
      </Card>

      {/* Upload Progress */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className="space-y-2">
          {Object.entries(uploadProgress).map(([fileName, progress]) => (
            <div key={fileName} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="truncate max-w-[200px]">{fileName}</span>
                <span className="text-muted-foreground">{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Uploaded Images Grid */}
      {images.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium">
              Uploaded Images ({images.length})
            </p>
            {images.length > 1 && (
              <Badge variant="secondary" className="text-xs">
                Drag to reorder
              </Badge>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = "move"
                  e.dataTransfer.setData("text/plain", index.toString())
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const fromIndex = parseInt(e.dataTransfer.getData("text/plain"))
                  reorderImages(fromIndex, index)
                }}
                className="relative group aspect-square rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400 transition-all cursor-move"
              >
                <Image
                  src={image}
                  alt={`Product image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
                />
                
                {/* Primary Badge */}
                {index === 0 && (
                  <Badge className="absolute top-2 left-2 bg-blue-600 text-xs">
                    Primary
                  </Badge>
                )}

                {/* Remove Button */}
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeImage(index)
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>

                {/* Image Index */}
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Help Text */}
      <p className="text-xs text-muted-foreground">
        Supported formats: PNG, JPG, JPEG, GIF, WebP • Max size: 10MB per image
        {images.length > 0 && " • First image will be the primary product image"}
      </p>
    </div>
  )
}
