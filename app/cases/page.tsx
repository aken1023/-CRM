"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, FileText, Calendar } from "lucide-react"
import Link from "next/link"

const cases = [
  {
    id: "P2024001",
    projectCode: "P2024RE015", // 新增專案代碼
    client: "台積電股份有限公司",
    subject: "竹科廠房設備",
    purpose: "抵押擔保",
    baseDate: "2024-01-15",
    commissionDate: "2024-01-10",
    deliveryDate: "2024-02-15",
    status: "已完成",
    amount: 500000,
    paymentStatus: "已付款",
    type: "動產鑑價",
  },
  {
    id: "P2024002",
    projectCode: "P2024RE016", // 新增專案代碼
    client: "聯發科技股份有限公司",
    subject: "新竹辦公大樓",
    purpose: "財務報表",
    baseDate: "2024-01-20",
    commissionDate: "2024-01-18",
    deliveryDate: "2024-02-20",
    status: "進行中",
    amount: 800000,
    paymentStatus: "未付款",
    type: "不動產鑑價",
  },
  {
    id: "P2024003",
    projectCode: "P2024IP003", // 新增專案代碼
    client: "鴻海精密工業股份有限公司",
    subject: "專利技術組合",
    purpose: "併購評估",
    baseDate: "2024-01-25",
    commissionDate: "2024-01-22",
    deliveryDate: "2024-03-01",
    status: "洽談中",
    amount: 1200000,
    paymentStatus: "未簽約",
    type: "無形資產",
  },
]

const statusColors = {
  洽談中: "outline",
  已簽約: "secondary",
  進行中: "default",
  已完成: "secondary",
} as const

const paymentColors = {
  未簽約: "outline",
  未付款: "destructive",
  部分付款: "secondary",
  已付款: "default",
} as const

export default function CasesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const filteredCases = cases.filter((case_) => {
    const matchesSearch =
      case_.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || case_.status === filterStatus
    const matchesType = filterType === "all" || case_.type === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">案件管理</h2>
          <p className="text-muted-foreground">管理鑑價案件與進度追蹤</p>
        </div>
        <Button asChild>
          <Link href="/cases/new">
            <Plus className="mr-2 h-4 w-4" />
            新增案件
          </Link>
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋案件編號、客戶或標的..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="案件狀態" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部狀態</SelectItem>
            <SelectItem value="洽談中">洽談中</SelectItem>
            <SelectItem value="已簽約">已簽約</SelectItem>
            <SelectItem value="進行中">進行中</SelectItem>
            <SelectItem value="已完成">已完成</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="鑑價類型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部類型</SelectItem>
            <SelectItem value="不動產鑑價">不動產鑑價</SelectItem>
            <SelectItem value="動產鑑價">動產鑑價</SelectItem>
            <SelectItem value="無形資產">無形資產</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>案件列表</CardTitle>
          <CardDescription>共 {filteredCases.length} 筆案件</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>案件編號</TableHead>
                <TableHead>專案代碼</TableHead>
                <TableHead>委託單位</TableHead>
                <TableHead>評價標的</TableHead>
                <TableHead>鑑價類型</TableHead>
                <TableHead>委託金額</TableHead>
                <TableHead>案件狀態</TableHead>
                <TableHead>付款狀態</TableHead>
                <TableHead>交付日期</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCases.map((case_) => (
                <TableRow key={case_.id}>
                  <TableCell className="font-medium">{case_.id}</TableCell>
                  <TableCell className="font-mono font-medium">{case_.projectCode}</TableCell>
                  <TableCell>{case_.client}</TableCell>
                  <TableCell>{case_.subject}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{case_.type}</Badge>
                  </TableCell>
                  <TableCell>NT${case_.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={statusColors[case_.status as keyof typeof statusColors]}>{case_.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={paymentColors[case_.paymentStatus as keyof typeof paymentColors]}>
                      {case_.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{case_.deliveryDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/cases/${case_.id}`}>查看</Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/cases/${case_.id}/edit`}>編輯</Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredCases.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">找不到符合條件的案件</h3>
            <p className="text-muted-foreground mb-4">請調整搜尋條件或新增案件</p>
            <Button asChild>
              <Link href="/cases/new">新增案件</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
