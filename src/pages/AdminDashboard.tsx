import { useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Package, ShoppingCart, Image as ImageIcon, Search, Filter, Download, MoreHorizontal } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const AdminDashboard = () => {
  const { tab } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(tab || "orders");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (tab && tab !== activeTab) {
      setActiveTab(tab);
    }
  }, [tab, activeTab]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    navigate(`/admin/${value}`);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <SEOHead 
          title="Admin Login - AfrPrint"
          description="Admin access only."
          canonical="/admin"
          noIndex={true}
        />
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
            Admin Access
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            Hint: The password is <strong>admin123</strong>
          </p>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-slate-100">
            <form className="space-y-6" onSubmit={(e) => { 
              e.preventDefault(); 
              if (password === 'admin123') setIsAuthenticated(true); 
              else alert('Incorrect password'); 
            }}>
              <div>
                <Label htmlFor="password">Admin Password</Label>
                <div className="mt-1">
                  <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
              </div>
              <Button type="submit" className="w-full">Access Dashboard</Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <SEOHead 
        title="Admin Dashboard - AfrPrint"
        description="Manage orders, inventory, and customer uploads."
        canonical="/admin"
        noIndex={true}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your print-on-demand platform</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Export Data</Button>
            <Button>Generate Report</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center justify-between">
                Total Orders
                <ShoppingCart className="w-4 h-4 text-slate-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,248</div>
              <p className="text-xs text-emerald-500 mt-1">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center justify-between">
                Active Inventory
                <Package className="w-4 h-4 text-slate-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3,592</div>
              <p className="text-xs text-slate-500 mt-1">Across 12 categories</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 flex items-center justify-between">
                Customer Uploads
                <ImageIcon className="w-4 h-4 text-slate-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">845</div>
              <p className="text-xs text-emerald-500 mt-1">+8% from last month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="orders">Order Processing</TabsTrigger>
            <TabsTrigger value="inventory">Inventory Management</TabsTrigger>
            <TabsTrigger value="uploads">Customer Uploads</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Process and track customer orders here.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4 gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input type="search" placeholder="Search orders..." className="pl-8" />
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filter
                  </Button>
                </div>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { id: "#ORD-7291", name: "Chukwuemeka A.", date: "Today, 10:42 AM", status: "New", amount: "₦15,000" },
                        { id: "#ORD-7290", name: "Adaeze O.", date: "Today, 09:15 AM", status: "Printing", amount: "₦42,500" },
                        { id: "#ORD-7289", name: "Femi B.", date: "Yesterday", status: "Shipped", amount: "₦12,000" },
                        { id: "#ORD-7288", name: "Ngozi K.", date: "Yesterday", status: "Delivered", amount: "₦8,500" },
                      ].map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.name}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell>
                            <Badge variant={
                              order.status === "New" ? "default" :
                              order.status === "Printing" ? "secondary" :
                              order.status === "Shipped" ? "outline" : "outline"
                            } className={order.status === "Delivered" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : ""}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.amount}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">View</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
                <CardDescription>Track stock levels for blank products.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4 gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input type="search" placeholder="Search products..." className="pl-8" />
                  </div>
                  <Button size="sm">Add Stock</Button>
                </div>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Stock Level</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: "Classic T-Shirt (Black, L)", sku: "TS-BLK-L", cat: "Apparel", stock: 145, status: "In Stock" },
                        { name: "Classic T-Shirt (White, M)", sku: "TS-WHT-M", cat: "Apparel", stock: 82, status: "In Stock" },
                        { name: "Ceramic Mug (11oz)", sku: "MG-CER-11", cat: "Drinkware", stock: 12, status: "Low Stock" },
                        { name: "Premium Hoodie (Navy, XL)", sku: "HD-NVY-XL", cat: "Apparel", stock: 0, status: "Out of Stock" },
                      ].map((item) => (
                        <TableRow key={item.sku}>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>{item.sku}</TableCell>
                          <TableCell>{item.cat}</TableCell>
                          <TableCell>{item.stock}</TableCell>
                          <TableCell>
                            <Badge variant={
                              item.status === "In Stock" ? "outline" :
                              item.status === "Low Stock" ? "secondary" : "destructive"
                            } className={item.status === "In Stock" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : item.status === "Low Stock" ? "bg-amber-100 text-amber-800 border-amber-200" : ""}>
                              {item.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="uploads">
            <Card>
              <CardHeader>
                <CardTitle>Customer Uploads</CardTitle>
                <CardDescription>Review and download artwork uploaded by customers.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "https://vibe.filesafe.space/1779608567073341451/assets/7d26c98f-00c5-47c9-aa4f-6cc05bf5138b.png",
                    "https://vibe.filesafe.space/1779608567073341451/assets/f4da6f08-46c5-4d18-827e-070bd765f393.png",
                    "https://vibe.filesafe.space/1779608567073341451/assets/78df8939-6dae-4163-84d1-07f743115d34.png",
                    "https://vibe.filesafe.space/1779608567073341451/assets/33c94c37-7ef8-483b-b112-20ca26fe6c12.png",
                  ].map((img, i) => (
                    <div key={i} className="border rounded-lg p-3 group relative">
                      <div className="aspect-square bg-slate-100 rounded-md mb-3 overflow-hidden">
                        <img src={img} alt="Upload" className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xs font-medium text-slate-900 truncate">customer_design_{i+1}.png</p>
                      <p className="text-xs text-slate-500">Uploaded: Today</p>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0"><Download className="w-4 h-4" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
