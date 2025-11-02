import mongoose from "mongoose";
import { Product } from "../lib/models";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/computer-repair-shop";

const sampleProducts = [
  {
    name: "MacBook Pro 16\" M3 Max",
    slug: "macbook-pro-16-m3-max",
    description: "The ultimate pro laptop. Supercharged by M3 Max chip with 16-core CPU and 40-core GPU. Features stunning Liquid Retina XDR display, up to 128GB unified memory, and all-day battery life. Perfect for video editing, 3D rendering, and intensive development work.",
    brand: "Apple",
    category: "Laptops",
    price: 3499,
    comparePrice: 3999,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&h=1000&fit=crop"
    ],
    videos: [
      "https://www.youtube.com/embed/ctkW3V0Mh-k"
    ],
    sku: "MBP-M3MAX-16-2024",
    stock: 15,
    rating: 4.9,
    reviewCount: 127,
    specifications: {
      "Processor": "Apple M3 Max (16-core CPU, 40-core GPU)",
      "Memory": "64GB Unified Memory",
      "Storage": "2TB SSD",
      "Display": "16.2\" Liquid Retina XDR (3456 x 2234)",
      "Graphics": "Integrated 40-core GPU",
      "Battery": "Up to 22 hours",
      "Weight": "4.8 lbs (2.16 kg)",
      "OS": "macOS Sonoma",
      "Ports": "3x Thunderbolt 4, HDMI, SD Card, MagSafe 3",
      "Warranty": "1 Year AppleCare"
    },
    features: [
      "M3 Max chip with 16-core CPU",
      "40-core GPU for pro graphics",
      "Liquid Retina XDR display",
      "Up to 128GB unified memory",
      "22-hour battery life",
      "Six-speaker sound system",
      "Studio-quality microphones",
      "1080p FaceTime HD camera",
      "Touch ID",
      "Backlit Magic Keyboard"
    ],
    tags: ["Apple", "MacBook", "M3", "Pro", "Laptop", "Premium", "Video Editing", "Development"],
    status: "active",
    featured: true,
    trending: true,
    seo: {
      title: "MacBook Pro 16\" M3 Max - Ultimate Pro Laptop for Creators",
      description: "Experience unprecedented performance with MacBook Pro 16\" featuring M3 Max chip. Perfect for video editing, 3D rendering, and professional work.",
      keywords: ["MacBook", "M3 Max", "Apple", "Pro Laptop", "Video Editing"],
      slug: "macbook-pro-16-m3-max"
    }
  },
  {
    name: "Dell XPS 15 9530 Developer Edition",
    slug: "dell-xps-15-9530-developer",
    description: "Premium developer laptop with 13th Gen Intel Core i9, NVIDIA RTX 4070, and stunning 3.5K OLED display. Pre-installed with Ubuntu for seamless Linux development. Features premium build quality, excellent keyboard, and powerful performance for any workload.",
    brand: "Dell",
    category: "Laptops",
    price: 2299,
    comparePrice: 2799,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=1000&h=1000&fit=crop"
    ],
    sku: "XPS-15-9530-DEV",
    stock: 12,
    rating: 4.7,
    reviewCount: 89,
    specifications: {
      "Processor": "Intel Core i9-13900H (14-core, 20-thread)",
      "Memory": "32GB DDR5 4800MHz",
      "Storage": "1TB NVMe SSD",
      "Display": "15.6\" 3.5K (3456 x 2160) OLED Touch",
      "Graphics": "NVIDIA GeForce RTX 4070 8GB",
      "Battery": "86Wh, up to 12 hours",
      "Weight": "4.23 lbs (1.92 kg)",
      "OS": "Ubuntu 22.04 LTS",
      "Ports": "2x Thunderbolt 4, USB-C 3.2, SD Card",
      "Warranty": "3 Year Premium Support"
    },
    features: [
      "13th Gen Intel Core i9",
      "NVIDIA RTX 4070 Graphics",
      "3.5K OLED Touch Display",
      "Ubuntu pre-installed",
      "Premium aluminum chassis",
      "Backlit keyboard",
      "Windows Hello IR camera",
      "Quad speakers",
      "Wi-Fi 6E",
      "Precision touchpad"
    ],
    tags: ["Dell", "XPS", "Developer", "Linux", "Ubuntu", "RTX", "OLED"],
    status: "active",
    featured: true,
    trending: false,
    seo: {
      title: "Dell XPS 15 9530 Developer Edition - Linux Laptop with RTX 4070",
      description: "Professional developer laptop with Ubuntu, Intel i9, RTX 4070, and stunning OLED display. Perfect for coding and creative work.",
      keywords: ["Dell", "XPS", "Developer", "Linux", "Ubuntu"],
      slug: "dell-xps-15-9530-developer"
    }
  },
  {
    name: "ASUS ROG Strix G16 Gaming Laptop",
    slug: "asus-rog-strix-g16-gaming",
    description: "Dominate the competition with ROG Strix G16. Powered by Intel Core i9 and NVIDIA RTX 4080, featuring 240Hz QHD+ display, advanced cooling, and customizable RGB lighting. Built for gamers and content creators who demand the best.",
    brand: "ASUS",
    category: "Gaming Laptops",
    price: 2499,
    comparePrice: 2999,
    images: [
      "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1625252411748-79f97dc35610?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=1000&h=1000&fit=crop"
    ],
    sku: "ROG-G16-4080-2024",
    stock: 8,
    rating: 4.8,
    reviewCount: 156,
    specifications: {
      "Processor": "Intel Core i9-14900HX (24-core)",
      "Memory": "32GB DDR5 5600MHz",
      "Storage": "2TB PCIe Gen4 SSD",
      "Display": "16\" QHD+ (2560 x 1600) 240Hz",
      "Graphics": "NVIDIA GeForce RTX 4080 12GB",
      "Battery": "90Wh",
      "Weight": "5.51 lbs (2.5 kg)",
      "OS": "Windows 11 Pro",
      "Ports": "Thunderbolt 4, USB 3.2, HDMI 2.1, Ethernet",
      "Cooling": "ROG Intelligent Cooling with liquid metal"
    },
    features: [
      "Intel Core i9-14900HX",
      "RTX 4080 12GB GDDR6",
      "240Hz QHD+ Display",
      "Advanced cooling system",
      "Per-key RGB keyboard",
      "Dolby Atmos",
      "Wi-Fi 6E",
      "MUX Switch",
      "Aura Sync lighting",
      "Premium build quality"
    ],
    tags: ["ASUS", "ROG", "Gaming", "RTX 4080", "240Hz", "RGB", "High Performance"],
    status: "active",
    featured: true,
    trending: true,
    seo: {
      title: "ASUS ROG Strix G16 Gaming Laptop - RTX 4080, 240Hz Display",
      description: "Ultimate gaming laptop with Intel i9-14900HX, RTX 4080, and 240Hz QHD+ display. Dominate games and content creation.",
      keywords: ["ASUS", "ROG", "Gaming", "RTX 4080", "240Hz"],
      slug: "asus-rog-strix-g16-gaming"
    }
  },
  {
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    slug: "lenovo-thinkpad-x1-carbon-gen11",
    description: "The ultimate business laptop. Ultra-lightweight at 2.48 lbs, featuring 13th Gen Intel processors, stunning 2.8K OLED display, and legendary ThinkPad keyboard. Military-grade durability meets premium design. Perfect for professionals on the go.",
    brand: "Lenovo",
    category: "Business Laptops",
    price: 1899,
    comparePrice: 2299,
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=1000&h=1000&fit=crop"
    ],
    sku: "X1C-GEN11-2024",
    stock: 20,
    rating: 4.6,
    reviewCount: 94,
    specifications: {
      "Processor": "Intel Core i7-1365U (10-core)",
      "Memory": "16GB LPDDR5",
      "Storage": "512GB NVMe SSD",
      "Display": "14\" 2.8K (2880 x 1800) OLED",
      "Graphics": "Integrated Intel Iris Xe",
      "Battery": "57Wh, up to 15 hours",
      "Weight": "2.48 lbs (1.12 kg)",
      "OS": "Windows 11 Pro",
      "Ports": "2x Thunderbolt 4, 2x USB-A, HDMI",
      "Security": "Fingerprint, IR Camera, TPM 2.0"
    },
    features: [
      "Ultra-lightweight design",
      "2.8K OLED display",
      "Legendary ThinkPad keyboard",
      "TrackPoint pointing stick",
      "15-hour battery life",
      "Rapid Charge",
      "Military-grade durability",
      "Dolby Atmos speakers",
      "Privacy shutter",
      "Windows Hello"
    ],
    tags: ["Lenovo", "ThinkPad", "Business", "Lightweight", "OLED", "Professional"],
    status: "active",
    featured: true,
    trending: false,
    seo: {
      title: "Lenovo ThinkPad X1 Carbon Gen 11 - Ultra-Lightweight Business Laptop",
      description: "Ultimate business laptop with 2.8K OLED, Intel i7, legendary keyboard. Perfect for professionals.",
      keywords: ["Lenovo", "ThinkPad", "Business", "Lightweight"],
      slug: "lenovo-thinkpad-x1-carbon-gen11"
    }
  },
  {
    name: "HP Envy 34 All-in-One Desktop",
    slug: "hp-envy-34-aio-desktop",
    description: "Stunning all-in-one desktop with curved 34\" 5K display, powerful Intel Core i9, and NVIDIA RTX graphics. Perfect for creative professionals and multitaskers. Features premium Bang & Olufsen audio, wireless keyboard and mouse, and elegant design.",
    brand: "HP",
    category: "Desktops",
    price: 2199,
    comparePrice: 2699,
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1000&h=1000&fit=crop"
    ],
    sku: "ENVY-34-AIO-2024",
    stock: 10,
    rating: 4.5,
    reviewCount: 67,
    specifications: {
      "Processor": "Intel Core i9-13900",
      "Memory": "32GB DDR5",
      "Storage": "1TB SSD + 2TB HDD",
      "Display": "34\" 5K (5120 x 2160) Curved IPS",
      "Graphics": "NVIDIA GeForce RTX 3060 6GB",
      "Camera": "16MP Magnetic 4K Webcam",
      "Audio": "Bang & Olufsen Quad Speakers",
      "OS": "Windows 11 Home",
      "Connectivity": "Wi-Fi 6E, Bluetooth 5.3",
      "Ports": "Thunderbolt 4, USB-A, USB-C, SD Card"
    },
    features: [
      "34\" 5K Curved Display",
      "Intel Core i9-13900",
      "RTX 3060 Graphics",
      "16MP 4K Webcam",
      "Bang & Olufsen Audio",
      "Wireless keyboard & mouse",
      "Elegant modern design",
      "Height-adjustable stand",
      "Cable management",
      "Windows Hello"
    ],
    tags: ["HP", "Envy", "All-in-One", "5K", "Curved", "Desktop", "Creative"],
    status: "active",
    featured: true,
    trending: false,
    seo: {
      title: "HP Envy 34 All-in-One Desktop - 5K Curved Display",
      description: "Stunning all-in-one with 34\" 5K curved display, Intel i9, RTX 3060. Perfect for creative work.",
      keywords: ["HP", "Envy", "All-in-One", "5K", "Desktop"],
      slug: "hp-envy-34-aio-desktop"
    }
  },
  {
    name: "Microsoft Surface Laptop Studio 2",
    slug: "microsoft-surface-laptop-studio-2",
    description: "The most powerful Surface yet. Unique design transforms from laptop to studio to tablet mode. Features Intel Core i7, NVIDIA RTX 4060, stunning PixelSense touchscreen, and Surface Slim Pen 2. Perfect for creators and designers.",
    brand: "Microsoft",
    category: "2-in-1 Laptops",
    price: 2399,
    comparePrice: 2799,
    images: [
      "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1000&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=1000&h=1000&fit=crop"
    ],
    sku: "SURFACE-LS2-2024",
    stock: 14,
    rating: 4.7,
    reviewCount: 82,
    specifications: {
      "Processor": "Intel Core i7-13700H (14-core)",
      "Memory": "32GB LPDDR5x",
      "Storage": "1TB NVMe SSD",
      "Display": "14.4\" PixelSense (2400 x 1600) Touch 120Hz",
      "Graphics": "NVIDIA GeForce RTX 4060 8GB",
      "Battery": "Up to 18 hours",
      "Weight": "4.37 lbs (1.98 kg)",
      "OS": "Windows 11 Pro",
      "Ports": "2x Thunderbolt 4, USB-A, Surface Connect",
      "Pen": "Surface Slim Pen 2 support"
    },
    features: [
      "Unique 3-mode design",
      "120Hz PixelSense Display",
      "RTX 4060 Graphics",
      "Surface Slim Pen 2 ready",
      "Quad speakers",
      "Studio microphones",
      "1080p FHD camera",
      "Windows Hello",
      "18-hour battery",
      "Premium build"
    ],
    tags: ["Microsoft", "Surface", "2-in-1", "Touchscreen", "Creator", "Pen Support"],
    status: "active",
    featured: true,
    trending: true,
    seo: {
      title: "Microsoft Surface Laptop Studio 2 - Versatile Creator Laptop",
      description: "Transform from laptop to studio to tablet. RTX 4060, 120Hz PixelSense display, pen support.",
      keywords: ["Microsoft", "Surface", "2-in-1", "Creator", "Touchscreen"],
      slug: "microsoft-surface-laptop-studio-2"
    }
  },
  {
    name: "MSI Creator Z16P Professional Laptop",
    slug: "msi-creator-z16p-professional",
    description: "Built for creators. Features QHD+ Mini LED display with 100% DCI-P3, Intel Core i9, RTX 4070, and premium materials. MSI True Color technology ensures accurate colors for photo and video editing. Creator Center for performance optimization.",
    brand: "MSI",
    category: "Creator Laptops",
    price: 2699,
    comparePrice: 3199,
    images: [
      "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?w=1000&h=1000&fit=crop"
    ],
    sku: "CREATOR-Z16P-2024",
    stock: 6,
    rating: 4.6,
    reviewCount: 43,
    specifications: {
      "Processor": "Intel Core i9-13950HX (24-core)",
      "Memory": "64GB DDR5",
      "Storage": "2TB NVMe SSD",
      "Display": "16\" QHD+ (2560 x 1600) Mini LED 165Hz",
      "Graphics": "NVIDIA GeForce RTX 4070 8GB",
      "Color Accuracy": "100% DCI-P3, Calman Verified",
      "Weight": "5.29 lbs (2.4 kg)",
      "OS": "Windows 11 Pro for Workstations",
      "Ports": "Thunderbolt 4, USB 3.2, HDMI, SD Card",
      "Cooling": "Cooler Boost Trinity+"
    },
    features: [
      "Mini LED Display",
      "100% DCI-P3 color",
      "Intel i9-13950HX",
      "RTX 4070 Studio",
      "MSI True Color",
      "Creator Center software",
      "Aluminum chassis",
      "Hi-Res Audio",
      "Per-key RGB",
      "Thunderbolt 4"
    ],
    tags: ["MSI", "Creator", "Mini LED", "DCI-P3", "Professional", "Content Creation"],
    status: "active",
    featured: false,
    trending: true,
    seo: {
      title: "MSI Creator Z16P - Professional Creator Laptop with Mini LED",
      description: "Built for creators with Mini LED display, 100% DCI-P3, RTX 4070 Studio, accurate colors.",
      keywords: ["MSI", "Creator", "Mini LED", "DCI-P3", "Professional"],
      slug: "msi-creator-z16p-professional"
    }
  },
  {
    name: "Acer Predator Orion 7000 Gaming Desktop",
    slug: "acer-predator-orion-7000-gaming",
    description: "Extreme gaming performance in a stunning chassis. Features Intel Core i9-14900K, NVIDIA RTX 4090, liquid cooling, and aggressive RGB design. Easily upgradeable with tool-less access. Dominate at 4K gaming and heavy workloads.",
    brand: "Acer",
    category: "Gaming Desktops",
    price: 3999,
    comparePrice: 4599,
    images: [
      "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1000&h=1000&fit=crop"
    ],
    sku: "PRED-ORION-7K-2024",
    stock: 4,
    rating: 4.9,
    reviewCount: 38,
    specifications: {
      "Processor": "Intel Core i9-14900K (24-core, up to 6.0GHz)",
      "Memory": "64GB DDR5 6400MHz",
      "Storage": "2TB NVMe Gen4 SSD + 4TB HDD",
      "Graphics": "NVIDIA GeForce RTX 4090 24GB",
      "Cooling": "Liquid CPU + Triple Fan GPU",
      "Power Supply": "1000W 80+ Gold",
      "Case": "Predator Orion with EMI-compliant Glass",
      "OS": "Windows 11 Pro",
      "Connectivity": "Wi-Fi 6E, 2.5Gb Ethernet",
      "RGB": "PredatorSense RGB Control"
    },
    features: [
      "Intel i9-14900K unlocked",
      "RTX 4090 24GB",
      "Liquid CPU cooling",
      "64GB DDR5 RAM",
      "Tool-less chassis",
      "RGB Fusion 2.0",
      "VR Ready",
      "8K capable",
      "Easy upgrades",
      "Premium build"
    ],
    tags: ["Acer", "Predator", "Gaming", "RTX 4090", "Desktop", "Extreme", "4K Gaming"],
    status: "active",
    featured: false,
    trending: true,
    seo: {
      title: "Acer Predator Orion 7000 - Extreme Gaming Desktop with RTX 4090",
      description: "Dominate with Intel i9-14900K, RTX 4090, liquid cooling. Ultimate 4K gaming performance.",
      keywords: ["Acer", "Predator", "Gaming", "RTX 4090", "Desktop"],
      slug: "acer-predator-orion-7000-gaming"
    }
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert sample products
    const result = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${result.length} products`);

    // Display summary
    console.log("\n=== Product Summary ===");
    console.log(`Featured: ${result.filter(p => p.featured).length}`);
    console.log(`Trending: ${result.filter(p => p.trending).length}`);
    console.log(`Total Stock: ${result.reduce((sum, p) => sum + p.stock, 0)}`);
    
    console.log("\n=== Products by Brand ===");
    const brands = [...new Set(result.map(p => p.brand))];
    brands.forEach(brand => {
      const count = result.filter(p => p.brand === brand).length;
      console.log(`${brand}: ${count} products`);
    });

    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
    console.log("✅ Seed completed successfully!");
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
}

seedProducts();
