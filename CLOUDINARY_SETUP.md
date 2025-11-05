# Product Management System with Cloudinary Integration

## Overview
This application now features an enterprise-level product management system with professional Cloudinary image uploads, advanced filtering, and responsive carousels.

## Features Implemented

### 1. **Cloudinary Image Upload System**
- **API Route**: `/api/upload` handles image uploads to Cloudinary
- **CloudinaryUploader Component**: Reusable upload component with drag-and-drop support
- **Features**:
  - Automatic image optimization (max 1000x1000px)
  - Multiple image uploads
  - Image preview with thumbnails
  - Delete functionality
  - Primary image indicator
  - Progress indication

### 2. **Enterprise Product Listing Page** (`/products`)
- **Advanced Filtering**:
  - Search by name, description, or brand
  - Filter by category and brand
  - Price range slider
  - Sort by price, name, featured, trending
- **View Modes**:
  - Grid view (responsive: 1-4 columns)
  - List view for detailed product info
- **Product Cards Include**:
  - Image carousel integration
  - Badge system (Featured, Trending, Discount %)
  - Stock indicators
  - Rating display
  - Responsive design
  - Hover effects and transitions

### 3. **Enhanced Product Detail Page** (`/products/[slug]`)
- **Image Gallery**:
  - Full-width responsive carousel using Embla
  - Image navigation with dots
  - Smooth transitions and animations
  - Primary image highlighting
- **Product Information**:
  - Variant support with attributes
  - Dynamic pricing based on variants
  - Stock management per variant
  - Specifications and features tabs
  - Trust badges (Warranty, Returns, etc.)

### 4. **Professional UI Components**
- Carousel component using `embla-carousel-react`
- Advanced filtering with shadcn/ui components
- Responsive navigation bar
- Professional product cards with hover effects

## Setup Instructions

### Prerequisites
1. Node.js 18+ and npm/yarn/bun
2. Cloudinary account ([Sign up](https://cloudinary.com/))
3. MongoDB database

### Environment Variables

Add these to your `.env.local` file:

```bash
# Cloudinary Configuration (REQUIRED for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here

# MongoDB
MONGODB_URI=your_mongodb_connection_string

# Better Auth (if using authentication)
BETTER_AUTH_SECRET=your_secret_key
```

### Getting Cloudinary Credentials:

1. Go to [Cloudinary Console](https://console.cloudinary.com/)
2. Navigate to **Dashboard**
3. Find your credentials:
   - **Cloud Name**: Your account cloud name
   - **API Key**: Your API key
   - **API Secret**: Your API secret (click to reveal)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Usage

### Admin: Upload Product Images

1. Navigate to `/admin/products/new`
2. Use the Cloudinary uploader in the Media step
3. Click to upload or drag & drop images
4. Images are automatically optimized and uploaded to Cloudinary
5. Arrange images (first image is primary)
6. Save product

### Alternative: Manual Image URL Entry

You can still paste image URLs directly if needed in the admin forms.

### Customer: Browse Products

1. Visit `/products`
2. Use filters to narrow down products
3. Toggle between grid/list view
4. Search by keywords
5. Click product to view details
6. View image carousel on product page
7. Select variants (if available)
8. Add to cart

## Component Usage

### CloudinaryUploader Component

```tsx
import { CloudinaryUploader } from "@/components/cloudinary-uploader"

function MyForm() {
  const [images, setImages] = useState<string[]>([])

  return (
    <CloudinaryUploader
      images={images}
      onImagesChange={setImages}
      maxImages={10}
      folder="products"
    />
  )
}
```

### Props:
- `images`: Array of image URLs
- `onImagesChange`: Callback when images change
- `maxImages`: Maximum number of images (default: 10)
- `folder`: Cloudinary folder name (default: "products")

## API Endpoints

### POST `/api/upload`
Upload image to Cloudinary

**Request Body:**
```json
{
  "image": "data:image/png;base64,...",
  "folder": "products"
}
```

**Response:**
```json
{
  "success": true,
  "url": "https://res.cloudinary.com/...",
  "publicId": "products/abc123"
}
```

### DELETE `/api/upload?publicId=xxx`
Delete image from Cloudinary

**Query Params:**
- `publicId`: Cloudinary public ID of the image

**Response:**
```json
{
  "success": true,
  "message": "Image deleted successfully"
}
```

## Product Model Updates

Products now support:
- Multiple images (array)
- Image carousel
- Variants with separate images
- Featured/Trending badges
- Compare pricing for discounts
- Rating and review counts
- SEO metadata
- Tags and specifications

## Performance Optimizations

1. **Cloudinary Auto-Optimization**:
   - Automatic format conversion (WebP, AVIF)
   - Quality optimization
   - Responsive image sizing

2. **Next.js Image Component**:
   - Lazy loading
   - Responsive srcsets
   - Blur placeholder support

3. **Efficient Filtering**:
   - Client-side filtering for fast UX
   - Debounced search
   - Optimized re-renders

## Troubleshooting

### Images Not Uploading

1. Check Cloudinary credentials in `.env.local`
2. Verify API route is accessible
3. Check browser console for errors
4. Ensure file size < 10MB
5. Check Cloudinary dashboard for usage limits

### Carousel Not Working

1. Verify `embla-carousel-react` is installed
2. Check that images array has items
3. Ensure Image component has proper `sizes` prop

### Products Not Displaying

1. Check MongoDB connection
2. Verify products exist in database
3. Check `/api/products` endpoint response
4. Review browser console for errors

## Future Enhancements

- [ ] Drag-and-drop image reordering
- [ ] Image cropping and editing
- [ ] Video upload support
- [ ] Bulk image upload
- [ ] Image CDN caching strategy
- [ ] Advanced variant management
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Related products carousel

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Cloudinary documentation
3. Check Next.js Image documentation
4. Open an issue in the repository

## Credits

- **UI Components**: shadcn/ui
- **Image Hosting**: Cloudinary
- **Carousel**: Embla Carousel
- **Framework**: Next.js 14+
- **Styling**: Tailwind CSS
