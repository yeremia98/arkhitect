"use client"

import { create } from "zustand"

interface Notification {
  id: string
  title: string
  message: string
  type: "success" | "warning" | "error" | "info"
  read: boolean
  createdAt: string
}

interface NotificationState {
  items: Notification[]
  unreadCount: number
  fetchNotifications: () => Promise<void>
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (n: Omit<Notification, "id" | "read" | "createdAt">) => void
}

const dummyNotifications: Notification[] = [
  { id: "1", title: "Payment Received", message: "Payment of $249.99 processed", type: "success", read: false, createdAt: new Date().toISOString() },
  { id: "2", title: "Security Alert", message: "New login from unrecognized device", type: "warning", read: false, createdAt: new Date(Date.now() - 900000).toISOString() },
  { id: "3", title: "Backup Complete", message: "Weekly backup completed", type: "info", read: true, createdAt: new Date(Date.now() - 3600000).toISOString() },
]

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  items: dummyNotifications,
  unreadCount: dummyNotifications.filter((n) => !n.read).length,

  fetchNotifications: async () => {
    // Ganti dengan: const res = await api.get("/notifications")
    await new Promise((r) => setTimeout(r, 300))
    set({ items: dummyNotifications, unreadCount: dummyNotifications.filter((n) => !n.read).length })
  },

  markAsRead: (id) =>
    set((state) => {
      const items = state.items.map((n) => (n.id === id ? { ...n, read: true } : n))
      return { items, unreadCount: items.filter((n) => !n.read).length }
    }),

  markAllAsRead: () =>
    set((state) => ({
      items: state.items.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  addNotification: (n) =>
    set((state) => ({
      items: [
        { ...n, id: `notif-${Date.now()}`, read: false, createdAt: new Date().toISOString() },
        ...state.items,
      ],
      unreadCount: state.unreadCount + 1,
    })),
}))
