import { create } from "zustand"

export interface AdminStats {
  totalOrders: number
  totalRevenue: number
  totalCustomers: number
  totalRepairs: number
  monthlyRevenue: Array<{ month: string; revenue: number }>
  ordersByStatus: Array<{ status: string; count: number }>
  repairsByStatus: Array<{ status: string; count: number }>
  topProducts: Array<{ name: string; sales: number; revenue: number }>
  recentOrders: Array<{ id: string; customer: string; total: number; status: string; date: string }>
  recentRepairs: Array<{ id: string; customer: string; device: string; status: string; date: string }>
}

interface AppState {
  // Navigation
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  
  // Loading states
  pageLoading: boolean
  setPageLoading: (loading: boolean) => void
  
  // Notifications
  notifications: Array<{
    id: string
    title: string
    message: string
    type: "info" | "success" | "warning" | "error"
    read: boolean
    createdAt: string
  }>
  addNotification: (notification: Omit<AppState["notifications"][0], "id" | "read" | "createdAt">) => void
  markNotificationRead: (id: string) => void
  clearNotifications: () => void
  
  // Admin stats
  adminStats: AdminStats | null
  setAdminStats: (stats: AdminStats) => void
  
  // Search
  globalSearch: string
  setGlobalSearch: (search: string) => void
  
  // Theme
  theme: "light" | "dark" | "system"
  setTheme: (theme: AppState["theme"]) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Navigation
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  // Loading states
  pageLoading: false,
  setPageLoading: (loading) => set({ pageLoading: loading }),
  
  // Notifications
  notifications: [],
  addNotification: (notification) => {
    const id = Date.now().toString()
    const newNotification = {
      ...notification,
      id,
      read: false,
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }))
  },
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      ),
    })),
  clearNotifications: () => set({ notifications: [] }),
  
  // Admin stats
  adminStats: null,
  setAdminStats: (stats) => set({ adminStats: stats }),
  
  // Search
  globalSearch: "",
  setGlobalSearch: (search) => set({ globalSearch: search }),
  
  // Theme
  theme: "system",
  setTheme: (theme) => set({ theme }),
}))