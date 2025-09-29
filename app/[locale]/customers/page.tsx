"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Filter, Building2, Phone, Mail } from "lucide-react"
import Link from "next/link"

const customers = [
  {
    id: "C001",
    name: "台積電股份有限公司",
    taxId: "12345678",
    category: "企業", // 新增客戶類別
    industry: "半導體製造業",
    level: "A",
    contact: "張經理",
    phone: "02-1234-5678",
    email: "zhang@tsmc.com",
    source: "既有關係",
    totalValue: 2500000,
    cases: 12,
  },
  {
    id: "C002",
    name: "聯發科技股份有限公司",
    taxId: "87654321",
    category: "企業", // 新增客戶類別
    industry: "IC設計業",
    level: "A",
    contact: "李副理",
    phone: "03-5678-9012",
    email: "li@mediatek.com",
    source: "官網詢問",
    totalValue: 1800000,
    cases: 8,
  },
  {
    id: "C003",
    name: "王小明",
    taxId: "A123456789",
    category: "私人", // 新增私人客戶
    industry: "個人",
    level: "B",
    contact: "王小明",
    phone: "0912-345-678",
    email: "wang@gmail.com",
    source: "轉介紹",
    totalValue: 450000,
    cases: 3,
  },
]

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")
  const [filterIndustry, setFilterIndustry] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.contact.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = filterLevel === "all" || customer.level === filterLevel
    const matchesIndustry = filterIndustry === "all" || customer.industry === filterIndustry
    const matchesCategory = filterCategory === "all" || customer.category === filterCategory

    return matchesSearch && matchesLevel && matchesIndustry && matchesCategory
  })

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">客戶管理</h2>
          <p className="text-muted-foreground">管理客戶基本資料與關係維護</p>
        </div>
        <Button asChild>
          <Link href="/customers/new">
            <Plus className="mr-2 h-4 w-4" />
            新增客戶
          </Link>
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶名稱或聯絡人..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={filterLevel} onValueChange={setFilterLevel}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="客戶層級" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部層級</SelectItem>
            <SelectItem value="A">A級客戶</SelectItem>
            <SelectItem value="B">B級客戶</SelectItem>
            <SelectItem value="C">C級客戶</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterIndustry} onValueChange={setFilterIndustry}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="產業類別" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部產業</SelectItem>
            <SelectItem value="半導體製造業">半導體製造業</SelectItem>
            <SelectItem value="IC設計業">IC設計業</SelectItem>
            <SelectItem value="電子製造業">電子製造業</SelectItem>
            <SelectItem value="生技業">生技業</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="客戶類別" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部類別</SelectItem>
            <SelectItem value="企業">企業</SelectItem>
            <SelectItem value="私人">私人</SelectItem>
            <SelectItem value="政府機關">政府機關</SelectItem>
            <SelectItem value="非營利組織">非營利組織</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          更多篩選
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{customer.name}</CardTitle>
                  <CardDescription>統編: {customer.taxId}</CardDescription>
                </div>
                <Badge variant={customer.level === "A" ? "default" : customer.level === "B" ? "secondary" : "outline"}>
                  {customer.level}級客戶
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>
                  {customer.category} • {customer.industry}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{customer.contact}</span>
                  <span className="text-muted-foreground">•</span>
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{customer.email}</span>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">累計金額</span>
                <span className="font-medium">NT${customer.totalValue.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">案件數量</span>
                <span className="font-medium">{customer.cases} 件</span>
              </div>

              <div className="flex space-x-2 pt-2">
                <Button size="sm" className="flex-1" asChild>
                  <Link href={`/customers/${customer.id}`}>查看詳情</Link>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/contacts/new?customer=${customer.id}`}>新增聯繫</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">找不到符合條件的客戶</h3>
            <p className="text-muted-foreground mb-4">請調整搜尋條件或新增客戶</p>
            <Button asChild>
              <Link href="/customers/new">新增客戶</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
