"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, DollarSign, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

const payments = [
  {
    id: "PAY001",
    caseId: "P2024001",
    client: "台積電股份有限公司",
    totalAmount: 500000,
    receivedAmount: 500000,
    outstandingAmount: 0,
    invoiceNumber: "INV-2024-001",
    invoiceDate: "2024-01-20",
    dueDate: "2024-02-20",
    receivedDate: "2024-02-15",
    paymentMethod: "匯款",
    bankAccount: "台灣銀行-001",
    status: "已收款",
    overdueDays: 0,
  },
  {
    id: "PAY002",
    caseId: "P2024002",
    client: "聯發科技股份有限公司",
    totalAmount: 800000,
    receivedAmount: 400000,
    outstandingAmount: 400000,
    invoiceNumber: "INV-2024-002",
    invoiceDate: "2024-01-25",
    dueDate: "2024-02-25",
    receivedDate: "2024-02-20",
    paymentMethod: "匯款",
    bankAccount: "台灣銀行-001",
    status: "部分收款",
    overdueDays: 0,
  },
  {
    id: "PAY003",
    caseId: "P2024003",
    client: "鴻海精密工業股份有限公司",
    totalAmount: 1200000,
    receivedAmount: 0,
    outstandingAmount: 1200000,
    invoiceNumber: "INV-2024-003",
    invoiceDate: "2024-02-01",
    dueDate: "2024-03-01",
    receivedDate: null,
    paymentMethod: "匯款",
    bankAccount: "台灣銀行-001",
    status: "逾期",
    overdueDays: 5,
  },
]

const statusColors = {
  已收款: "default",
  部分收款: "secondary",
  未收款: "outline",
  逾期: "destructive",
} as const

const statusIcons = {
  已收款: CheckCircle,
  部分收款: Clock,
  未收款: Clock,
  逾期: AlertTriangle,
}

export default function PaymentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || payment.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const totalOutstanding = payments.reduce((sum, payment) => sum + payment.outstandingAmount, 0)
  const overdueAmount = payments
    .filter((p) => p.status === "逾期")
    .reduce((sum, payment) => sum + payment.outstandingAmount, 0)
  const overdueCount = payments.filter((p) => p.status === "逾期").length

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">收款管理</h2>
          <p className="text-muted-foreground">應收帳款與催收管理</p>
        </div>
        <Button asChild>
          <Link href="/payments/new">
            <Plus className="mr-2 h-4 w-4" />
            新增收款紀錄
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">總應收帳款</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">NT${totalOutstanding.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{payments.length} 筆帳款</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">逾期金額</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">NT${overdueAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{overdueCount} 筆逾期</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">本月收款</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">NT$900,000</div>
            <p className="text-xs text-muted-foreground">目標達成 75%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">待開發票</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 筆</div>
            <p className="text-xs text-muted-foreground">總金額 NT$650,000</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶、案件或發票號碼..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="收款狀態" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部狀態</SelectItem>
            <SelectItem value="已收款">已收款</SelectItem>
            <SelectItem value="部分收款">部分收款</SelectItem>
            <SelectItem value="未收款">未收款</SelectItem>
            <SelectItem value="逾期">逾期</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>收款紀錄</CardTitle>
          <CardDescription>共 {filteredPayments.length} 筆收款紀錄</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>案件編號</TableHead>
                <TableHead>客戶名稱</TableHead>
                <TableHead>發票號碼</TableHead>
                <TableHead>總金額</TableHead>
                <TableHead>已收金額</TableHead>
                <TableHead>未收金額</TableHead>
                <TableHead>到期日</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>逾期天數</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => {
                const StatusIcon = statusIcons[payment.status as keyof typeof statusIcons]
                return (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.caseId}</TableCell>
                    <TableCell>{payment.client}</TableCell>
                    <TableCell>{payment.invoiceNumber}</TableCell>
                    <TableCell>NT${payment.totalAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-green-600">NT${payment.receivedAmount.toLocaleString()}</TableCell>
                    <TableCell className={payment.outstandingAmount > 0 ? "text-red-600" : ""}>
                      NT${payment.outstandingAmount.toLocaleString()}
                    </TableCell>
                    <TableCell>{payment.dueDate}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <StatusIcon className="h-4 w-4" />
                        <Badge variant={statusColors[payment.status as keyof typeof statusColors]}>
                          {payment.status}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      {payment.overdueDays > 0 ? (
                        <span className="text-red-600 font-medium">{payment.overdueDays} 天</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/payments/${payment.id}`}>查看</Link>
                        </Button>
                        {payment.status === "逾期" && (
                          <Button size="sm" variant="destructive" asChild>
                            <Link href={`/payments/${payment.id}/collect`}>催收</Link>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredPayments.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <DollarSign className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">找不到符合條件的收款紀錄</h3>
            <p className="text-muted-foreground mb-4">請調整搜尋條件或新增收款紀錄</p>
            <Button asChild>
              <Link href="/payments/new">新增收款紀錄</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
