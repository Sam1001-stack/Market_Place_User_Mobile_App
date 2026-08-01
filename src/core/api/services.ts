import type {
  AppNotification,
  Banner,
  Category,
  Order,
  Product,
  SearchFilters,
  User,
  Vendor,
  Wallet,
} from '@core/types';
import {
  enrichProducts,
  mockBanners,
  mockCategories,
  mockNotifications,
  mockOrders,
  mockUser,
  mockVendors,
  mockWallet,
} from '@data/mockData';

function delay(ms = 400 + Math.random() * 400): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const products = enrichProducts();

// ---------- Auth ----------

export const authService = {
  async login(_email: string, _password: string) {
    await delay();
    return {
      user: mockUser,
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  },

  async register(_data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    await delay();
    return {
      user: mockUser,
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  },

  async verifyOtp(_code: string) {
    await delay();
    return {verified: true};
  },

  async forgotPassword(_email: string) {
    await delay();
    return {sent: true};
  },
};

// ---------- Products ----------

export const productService = {
  async getProducts(filters?: SearchFilters): Promise<Product[]> {
    await delay();
    let result = [...products];

    if (filters?.categoryId) {
      result = result.filter(p => p.categoryId === filters.categoryId);
    }
    if (filters?.vendorId) {
      result = result.filter(p => p.vendorId === filters.vendorId);
    }
    if (filters?.minPrice !== undefined) {
      result = result.filter(p => p.price >= filters.minPrice!);
    }
    if (filters?.maxPrice !== undefined) {
      result = result.filter(p => p.price <= filters.maxPrice!);
    }
    if (filters?.minRating !== undefined) {
      result = result.filter(p => p.rating >= filters.minRating!);
    }
    if (filters?.inStock) {
      result = result.filter(p => p.stock > 0);
    }
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q)),
      );
    }

    if (filters?.sortBy) {
      switch (filters.sortBy) {
        case 'price_asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'popular':
          result.sort((a, b) => b.soldCount - a.soldCount);
          break;
        case 'latest':
          result.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime(),
          );
          break;
      }
    }

    return result;
  },

  async getProduct(id: string): Promise<Product | undefined> {
    await delay();
    return products.find(p => p.id === id);
  },

  async getFeatured(): Promise<Product[]> {
    await delay();
    return products.filter(p => p.isFeatured);
  },

  async getTrending(): Promise<Product[]> {
    await delay();
    return products.filter(p => p.isTrending);
  },

  async getRelated(productId: string): Promise<Product[]> {
    await delay();
    const product = products.find(p => p.id === productId);
    if (!product) {
      return [];
    }
    return products
      .filter(
        p => p.id !== productId && p.categoryId === product.categoryId,
      )
      .slice(0, 6);
  },
};

// ---------- Categories ----------

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    await delay();
    return mockCategories;
  },

  async getCategory(id: string): Promise<Category | undefined> {
    await delay();
    return mockCategories.find(c => c.id === id);
  },
};

// ---------- Vendors ----------

export const vendorService = {
  async getVendors(): Promise<Vendor[]> {
    await delay();
    return mockVendors;
  },

  async getVendor(id: string): Promise<Vendor | undefined> {
    await delay();
    return mockVendors.find(v => v.id === id);
  },

  async getVendorProducts(vendorId: string): Promise<Product[]> {
    await delay();
    return products.filter(p => p.vendorId === vendorId);
  },
};

// ---------- Orders ----------

export const orderService = {
  async getOrders(): Promise<Order[]> {
    await delay();
    return mockOrders;
  },

  async getOrder(id: string): Promise<Order | undefined> {
    await delay();
    return mockOrders.find(o => o.id === id);
  },
};

// ---------- Wallet ----------

export const walletService = {
  async getWallet(): Promise<Wallet> {
    await delay();
    return mockWallet;
  },
};

// ---------- Notifications ----------

export const notificationService = {
  async getNotifications(): Promise<AppNotification[]> {
    await delay();
    return mockNotifications;
  },

  async markRead(
    id: string,
  ): Promise<{success: boolean}> {
    await delay();
    const notif = mockNotifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
    }
    return {success: true};
  },
};

// ---------- Home ----------

type HomeData = {
  banners: Banner[];
  featured: Product[];
  trending: Product[];
  vendors: Vendor[];
  categories: Category[];
  recommended: Product[];
};

export const homeService = {
  async getHome(): Promise<HomeData> {
    await delay();
    return {
      banners: mockBanners,
      featured: products.filter(p => p.isFeatured),
      trending: products.filter(p => p.isTrending),
      vendors: mockVendors,
      categories: mockCategories,
      recommended: products.slice(0, 8),
    };
  },
};
