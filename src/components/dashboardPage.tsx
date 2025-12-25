import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"
import { Users, UserCheck, BarChart3, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

// Sample data for different charts
const clientData = [
  { month: "Jan", active: 145, inactive: 35, new: 28 },
  { month: "Feb", active: 165, inactive: 30, new: 42 },
  { month: "Mar", active: 185, inactive: 25, new: 38 },
  { month: "Apr", active: 210, inactive: 20, new: 45 },
  { month: "May", active: 235, inactive: 18, new: 52 },
  { month: "Jun", active: 260, inactive: 15, new: 48 },
]

const userData = [
  { day: "Mon", logins: 420, signups: 28, active: 380 },
  { day: "Tue", logins: 380, signups: 32, active: 340 },
  { day: "Wed", logins: 450, signups: 45, active: 410 },
  { day: "Thu", logins: 520, signups: 38, active: 480 },
  { day: "Fri", logins: 490, signups: 42, active: 450 },
  { day: "Sat", logins: 290, signups: 18, active: 260 },
  { day: "Sun", logins: 310, signups: 22, active: 280 },
]

const userTableData = [
  {
    id: "USR-001",
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "Admin",
    status: "active",
    lastLogin: "2024-01-15",
    totalLogins: 145,
  },
  {
    id: "USR-002",
    name: "Bob Smith",
    email: "bob.smith@example.com",
    role: "User",
    status: "active",
    lastLogin: "2024-01-14",
    totalLogins: 89,
  },
  {
    id: "USR-003",
    name: "Carol Williams",
    email: "carol.w@example.com",
    role: "Manager",
    status: "active",
    lastLogin: "2024-01-15",
    totalLogins: 234,
  },
  {
    id: "USR-004",
    name: "David Brown",
    email: "david.brown@example.com",
    role: "User",
    status: "inactive",
    lastLogin: "2024-01-08",
    totalLogins: 52,
  },
  {
    id: "USR-005",
    name: "Emma Davis",
    email: "emma.d@example.com",
    role: "User",
    status: "active",
    lastLogin: "2024-01-15",
    totalLogins: 167,
  },
  {
    id: "USR-006",
    name: "Frank Miller",
    email: "frank.miller@example.com",
    role: "Admin",
    status: "active",
    lastLogin: "2024-01-14",
    totalLogins: 312,
  },
  {
    id: "USR-007",
    name: "Grace Wilson",
    email: "grace.w@example.com",
    role: "User",
    status: "active",
    lastLogin: "2024-01-15",
    totalLogins: 98,
  },
  {
    id: "USR-008",
    name: "Henry Moore",
    email: "henry.moore@example.com",
    role: "Manager",
    status: "pending",
    lastLogin: "2024-01-12",
    totalLogins: 23,
  },
]

const dashboardData = [
  { time: "00:00", revenue: 4200, orders: 48, traffic: 1250 },
  { time: "04:00", revenue: 2800, orders: 32, traffic: 850 },
  { time: "08:00", revenue: 5600, orders: 64, traffic: 1820 },
  { time: "12:00", revenue: 7200, orders: 82, traffic: 2340 },
  { time: "16:00", revenue: 6800, orders: 78, traffic: 2150 },
  { time: "20:00", revenue: 5400, orders: 58, traffic: 1680 },
]

const reportData = [
  { category: "Product A", sales: 8500, returns: 120, profit: 6800 },
  { category: "Product B", sales: 6200, returns: 85, profit: 5100 },
  { category: "Product C", sales: 9800, returns: 145, profit: 8200 },
  { category: "Product D", sales: 7300, returns: 98, profit: 6150 },
  { category: "Product E", sales: 5600, returns: 72, profit: 4800 },
]

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("client")

  const navItems = [
    { id: "client", label: "Client", icon: Users },
    { id: "user", label: "User", icon: UserCheck },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "report", label: "Report", icon: FileText },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r bg-card p-4">
        <div className="mb-8">
          <h2 className="text-xl font-bold">Analytics</h2>
          <p className="text-sm text-muted-foreground">Dashboard</p>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {activeSection === "client" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Client Analytics</h1>
                <p className="text-muted-foreground">Monitor client metrics and growth trends</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Clients</CardDescription>
                    <CardTitle className="text-3xl">260</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">+10.8% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Active Clients</CardDescription>
                    <CardTitle className="text-3xl">245</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">94.2% activity rate</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>New This Month</CardDescription>
                    <CardTitle className="text-3xl">48</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">+15.3% growth</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Client Growth Overview</CardTitle>
                  <CardDescription>Active vs inactive clients over 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={clientData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="active"
                        stackId="1"
                        stroke="hsl(var(--chart-1))"
                        fill="hsl(var(--chart-1))"
                        fillOpacity={0.6}
                        name="Active Clients"
                      />
                      <Area
                        type="monotone"
                        dataKey="inactive"
                        stackId="2"
                        stroke="hsl(var(--chart-4))"
                        fill="hsl(var(--chart-4))"
                        fillOpacity={0.6}
                        name="Inactive Clients"
                      />
                      <Area
                        type="monotone"
                        dataKey="new"
                        stackId="3"
                        stroke="hsl(var(--chart-2))"
                        fill="hsl(var(--chart-2))"
                        fillOpacity={0.6}
                        name="New Clients"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "user" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">User Analytics</h1>
                <p className="text-muted-foreground">Track user activity and engagement</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Weekly Logins</CardDescription>
                    <CardTitle className="text-3xl">2,860</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">+8.2% from last week</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>New Signups</CardDescription>
                    <CardTitle className="text-3xl">225</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">32 per day average</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Active Users</CardDescription>
                    <CardTitle className="text-3xl">2,400</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">83.9% engagement</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>User Activity Metrics</CardTitle>
                  <CardDescription>Daily logins, signups, and active users</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={userData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="logins" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Logins" />
                      <Bar dataKey="signups" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="Signups" />
                      <Bar dataKey="active" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} name="Active Users" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Directory</CardTitle>
                  <CardDescription>Complete list of all registered users</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Login</TableHead>
                        <TableHead className="text-right">Total Logins</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userTableData.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.id}</TableCell>
                          <TableCell>{user.name}</TableCell>
                          <TableCell className="text-muted-foreground">{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === "Admin" ? "default" : "secondary"}>{user.role}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                user.status === "active"
                                  ? "default"
                                  : user.status === "inactive"
                                    ? "destructive"
                                    : "outline"
                              }
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.lastLogin}</TableCell>
                          <TableCell className="text-right">{user.totalLogins}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "dashboard" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground">Real-time performance metrics</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Revenue</CardDescription>
                    <CardTitle className="text-3xl">$32,000</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">+12.5% from yesterday</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Orders</CardDescription>
                    <CardTitle className="text-3xl">362</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">60 orders per hour</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Site Traffic</CardDescription>
                    <CardTitle className="text-3xl">10,090</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">1,681 per hour</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Real-Time Performance</CardTitle>
                  <CardDescription>Revenue, orders, and traffic throughout the day</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={dashboardData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="time" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--chart-1))" }}
                        name="Revenue ($)"
                      />
                      <Line
                        type="monotone"
                        dataKey="orders"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--chart-2))" }}
                        name="Orders"
                      />
                      <Line
                        type="monotone"
                        dataKey="traffic"
                        stroke="hsl(var(--chart-3))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--chart-3))" }}
                        name="Traffic"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "report" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Product Reports</h1>
                <p className="text-muted-foreground">Analyze sales and profit performance</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Sales</CardDescription>
                    <CardTitle className="text-3xl">$37,400</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Across all products</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Returns</CardDescription>
                    <CardTitle className="text-3xl">520</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">1.4% return rate</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Net Profit</CardDescription>
                    <CardTitle className="text-3xl">$31,050</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">83% profit margin</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Product Performance Report</CardTitle>
                  <CardDescription>Sales, returns, and profit by product category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={reportData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="category" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="sales" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="Sales ($)" />
                      <Bar dataKey="returns" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} name="Returns" />
                      <Bar dataKey="profit" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Profit ($)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
