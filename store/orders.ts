import { create } from "zustand"

export interface Order {
  id: string
  orderNumber: string
  items: Array<{
    productId: string
    name: string
    price: number
    quantity: number
    image?: string
  }>
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  shippingAddress: {
    name: string
    phone: string
    street: string
    city: string
    state: string
    zipCode: string
  }
  trackingNumber?: string
  createdAt: string
  updatedAt: string
}

export interface RepairTicket {
  id: string
  ticketNumber: string
  deviceType: string
  brand: string
  model: string
  issueDescription: string
  images?: string[]
  status: "received" | "diagnosed" | "waiting-approval" | "in-progress" | "completed" | "delivered" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  estimatedCost?: number
  actualCost?: number
  diagnosis?: string
  dateReceived: string
  estimatedCompletion?: string
  actualCompletion?: string
  customerNotes?: string
}

interface OrderState {
  orders: Order[]
  repairTickets: RepairTicket[]
  loading: boolean
  error: string | null
  
  // Actions
  setOrders: (orders: Order[]) => void
  setRepairTickets: (tickets: RepairTicket[]) => void
  addOrder: (order: Order) => void
  addRepairTicket: (ticket: RepairTicket) => void
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  updateRepairStatus: (ticketId: string, status: RepairTicket["status"]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Getters
  getOrderById: (id: string) => Order | undefined
  getRepairTicketById: (id: string) => RepairTicket | undefined
  getOrdersByStatus: (status: Order["status"]) => Order[]
  getRepairTicketsByStatus: (status: RepairTicket["status"]) => RepairTicket[]
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  repairTickets: [],
  loading: false,
  error: null,
  
  setOrders: (orders) => set({ orders }),
  setRepairTickets: (tickets) => set({ repairTickets: tickets }),
  
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  
  addRepairTicket: (ticket) => 
    set((state) => ({ repairTickets: [ticket, ...state.repairTickets] })),
  
  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
      ),
    })),
  
  updateRepairStatus: (ticketId, status) =>
    set((state) => ({
      repairTickets: state.repairTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status } : ticket
      ),
    })),
  
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  getOrderById: (id) => get().orders.find((order) => order.id === id),
  
  getRepairTicketById: (id) => 
    get().repairTickets.find((ticket) => ticket.id === id),
  
  getOrdersByStatus: (status) =>
    get().orders.filter((order) => order.status === status),
  
  getRepairTicketsByStatus: (status) =>
    get().repairTickets.filter((ticket) => ticket.status === status),
}))