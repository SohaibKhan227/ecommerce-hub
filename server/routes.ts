import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { products, categories, insertProductSchema } from "@shared/schema";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Set up authentication
  setupAuth(app);

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
    const search = req.query.search as string | undefined;
    const featured = req.query.featured === 'true';
    const products = await storage.getProducts({ categoryId, search, featured });
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') return res.status(401).json({ message: "Unauthorized" });
    const product = await storage.createProduct(req.body);
    res.status(201).json(product);
  });

  app.put(api.products.update.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') return res.status(401).json({ message: "Unauthorized" });
    const product = await storage.updateProduct(Number(req.params.id), req.body);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.delete(api.products.delete.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') return res.status(401).json({ message: "Unauthorized" });
    await storage.deleteProduct(Number(req.params.id));
    res.status(204).send();
  });

  // Categories
  app.get(api.categories.list.path, async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.post(api.categories.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') return res.status(401).json({ message: "Unauthorized" });
    const category = await storage.createCategory(req.body);
    res.status(201).json(category);
  });

  // Orders
  app.post(api.orders.create.path, async (req, res) => {
    try {
        const { order, items } = req.body;
        
        // If logged in, attach userId
        if (req.isAuthenticated()) {
            order.userId = req.user.id;
        }

        // Calculate total amount from server-side prices to avoid tampering
        let totalAmount = 0;
        const orderItemsData = [];

        for (const item of items) {
            const product = await storage.getProduct(item.productId);
            if (!product) throw new Error(`Product ${item.productId} not found`);
            if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}`);
            
            const price = Number(product.price);
            totalAmount += price * item.quantity;
            orderItemsData.push({
                productId: item.productId,
                quantity: item.quantity,
                price: price
            });
        }
        
        order.totalAmount = totalAmount.toFixed(2);
        
        const createdOrder = await storage.createOrder(order, orderItemsData);
        res.status(201).json(createdOrder);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
  });

  app.get(api.orders.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    
    if (req.user.role === 'admin') {
        const orders = await storage.getOrders();
        res.json(orders);
    } else {
        const orders = await storage.getOrders(req.user.id);
        res.json(orders);
    }
  });
  
  app.get(api.orders.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    
    const order = await storage.getOrder(Number(req.params.id));
    if (!order) return res.status(404).json({ message: "Order not found" });
    
    if (req.user.role !== 'admin' && order.userId !== req.user.id) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    
    res.json(order);
  });

  app.patch(api.orders.updateStatus.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') return res.status(401).json({ message: "Unauthorized" });
    
    const { status, paymentStatus } = req.body;
    const order = await storage.updateOrderStatus(Number(req.params.id), status, paymentStatus);
    if (!order) return res.status(404).json({ message: "Order not found" });
    
    res.json(order);
  });

  // Seed data
  await seedDatabase();

  return httpServer;
}

import { hashPassword } from "./auth";

async function seedDatabase() {
    // Create admin user if not exists
    const adminUser = await storage.getUserByUsername("admin");
    if (!adminUser) {
        const hashedPassword = await hashPassword("admin123");
        await storage.createUser({
            username: "admin",
            password: hashedPassword,
            role: "admin",
            name: "Admin User",
            email: "admin@110chemicals.com"
        });
        console.log("Admin user created (username: admin, password: admin123)");
    }

    const existingCategories = await storage.getCategories();
    if (existingCategories.length > 0) return;

    console.log("Seeding database...");

    const cats = [
        { name: "Surfactants", slug: "surfactants", description: "Surface active agents for cleaning and foaming." },
        { name: "Emulsifiers", slug: "emulsifiers", description: "Ingredients to mix oil and water." },
        { name: "Preservatives", slug: "preservatives", description: "Prevents microbial growth." },
        { name: "Active Ingredients", slug: "actives", description: "Ingredients with specific benefits like anti-aging." },
        { name: "Fragrances", slug: "fragrances", description: "Scents for cosmetic products." }
    ];

    const createdCats = [];
    for (const c of cats) {
        createdCats.push(await storage.createCategory(c));
    }

    const products = [
        {
            categoryId: createdCats[0].id,
            name: "SLES 70% (Sodium Lauryl Ether Sulfate)",
            slug: "sles-70",
            description: "A highly effective anionic surfactant used in shampoos, body washes, and detergents.",
            inciName: "Sodium Laureth Sulfate",
            usageGuidelines: "Use 5-20% in rinse-off products.",
            safetyInfo: "Irritating to eyes and skin in concentrated form.",
            price: "850.00", // PKR
            stock: 100,
            imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1887",
            isFeatured: true
        },
        {
            categoryId: createdCats[0].id,
            name: "Coco Betaine (CAPB)",
            slug: "coco-betaine",
            description: "A mild amphoteric surfactant derived from coconut oil. Improves foam quality.",
            inciName: "Cocamidopropyl Betaine",
            usageGuidelines: "Use 2-10% as a secondary surfactant.",
            safetyInfo: "Generally safe, avoid contact with eyes.",
            price: "1200.00",
            stock: 50,
            imageUrl: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=2670",
            isFeatured: true
        },
        {
            categoryId: createdCats[1].id,
            name: "Emulsifying Wax NF",
            slug: "e-wax",
            description: "Complete vegetable-derived emulsifying wax for creams and lotions.",
            inciName: "Cetearyl Alcohol (and) Polysorbate 60",
            usageGuidelines: "Use 3-6% in emulsions.",
            safetyInfo: "Safe for use in cosmetics.",
            price: "2500.00",
            stock: 30,
            imageUrl: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&q=80&w=1887",
            isFeatured: false
        },
         {
            categoryId: createdCats[3].id,
            name: "Niacinamide (Vitamin B3)",
            slug: "niacinamide",
            description: "A water-soluble vitamin that works with the natural substances in your skin.",
            inciName: "Niacinamide",
            usageGuidelines: "Use 1-5% in water phase.",
            safetyInfo: "Low irritation potential.",
            price: "3500.00",
            stock: 20,
            imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=3030",
            isFeatured: true
        },
        {
            categoryId: createdCats[4].id,
            name: "Lavender Essential Oil",
            slug: "lavender-oil",
            description: "Pure therapeutic grade essential oil.",
            inciName: "Lavandula Angustifolia Oil",
            usageGuidelines: "Use 0.1-1% for fragrance.",
            safetyInfo: "Do not use undiluted on skin.",
            price: "1500.00",
            stock: 40,
            imageUrl: "https://images.unsplash.com/photo-1596434407525-46a9526716a5?auto=format&fit=crop&q=80&w=2787",
            isFeatured: true
        }
    ];

    for (const p of products) {
        await storage.createProduct(p as any);
    }
    
    console.log("Seeding complete.");
}
