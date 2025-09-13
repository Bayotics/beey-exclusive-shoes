"use client"

import { useState } from "react"
import { StatsCards } from "@/components/admin/stats-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 45230,
    totalProducts: 156,
    totalOrders: 89,
    totalCustomers: 234,
  })

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      total: 129.99,
      status: "pending",
      date: "2024-01-15",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      total: 89.99,
      status: "processing",
      date: "2024-01-15",
    },
    {
      id: "ORD-003",
      customer: "Mike Johnson",
      total: 199.99,
      status: "shipped",
      date: "2024-01-14",
    },
    {
      id: "ORD-004",
      customer: "Sarah Wilson",
      total: 159.99,
      status: "delivered",
      date: "2024-01-14",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
      </div>

      <StatsCards stats={stats} />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{order.id}</span>
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${order.total}</p>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                Add New Product
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                View All Orders
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                Manage Inventory
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                Customer Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
