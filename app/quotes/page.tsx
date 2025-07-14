"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, FileText, Calendar, Building2, AlertCircle } from "lucide-react"
import Link from "next/link"

const quotes = [
  {
    id: "Q2024001",
    client: "台積電股份有限公司",
    subject: "竹科12廠生產設備",
    amount: 500000,
    quoteDate: "2024-01-15",
    validUntil: "2024-02-15",
    status: "已簽約",
    contractDate: "2024-01-25",
    paymentTerms: "30天",
    source: "既有客戶",
    specialTerms: "無",
  },
  {
    id: "Q2024002",
    client: "聯發科技股份有限公司",
    subject: "新竹總部大樓",
    amount: 800000,
    quoteDate: "2024-01-20",
    validUntil: "2024-02-20",
    status: "待回覆",
    contractDate: null,
    paymentTerms: "分2期付款",
    source: "官網詢問",
    specialTerms: "50%簽約付款，50%完成付款",
  },
  {
    id: "Q2024003",
    client: "鴻海精密工業股份有限公司",
    subject: "智慧財產權組合",
    amount: 1200000,
    quoteDate: "2024-01-25",
    validUntil: "2024-02-25",
    status: "已過期",
    contractDate: null,
    paymentTerms: "分3期付款",
    source: "轉介紹",
    specialTerms: "緩付條款，可延後30天付款",
  },
]

const statusColors = {
  草稿: "outline",
  已發送: "secondary",
  待回覆: "default",
  已簽約: "default",
  已拒絕: "destructive",
  已過期: "destructive",
} as const

export default function QuotesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      quote.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || quote.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const totalQuoteValue = quotes.reduce((sum, quote) => sum + quote.amount, 0)
  const pendingQuotes = quotes.filter((q) => q.status === "待回覆").length
  const expiredQuotes = quotes.filter((q) => q.status === "已過期").length
  const signedQuotes = quotes.filter((q) => q.status === "已簽約").length

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">報價合約管理</h2>
          <p className="text-muted-foreground">報價單製作與合約管理</p>
        </div>
        <Button asChild>
          <Link href="/quotes/new">
            <Plus className="mr-2 h-4 w-4" />
            新增報價單
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">報價總金額</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">NT${totalQuoteValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{quotes.length} 筆報價</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">待回覆報價</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingQuotes}</div>
            <p className="text-xs text-muted-foreground">需要追蹤</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">已簽約</CardTitle>
            <Building2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{signedQuotes}</div>
            <p className="text-xs text-muted-foreground">成功簽約</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">已過期</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiredQuotes}</div>
            <p className="text-xs text-muted-foreground">需要更新</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶、標的或報價編號..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="報價狀態" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部狀態</SelectItem>
            <SelectItem value="草稿">草稿</SelectItem>
            <SelectItem value="已發送">已發送</SelectItem>
            <SelectItem value="待回覆">待回覆</SelectItem>
            <SelectItem value="已簽約">已簽約</SelectItem>
            <SelectItem value="已拒絕">已拒絕</SelectItem>
            <SelectItem value="已過期">已過期</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>報價單列表</CardTitle>
          <CardDescription>共 {filteredQuotes.length} 筆報價單</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>報價編號</TableHead>
                <TableHead>客戶名稱</TableHead>
                <TableHead>評價標的</TableHead>
                <TableHead>報價金額</TableHead>
                <TableHead>報價日期</TableHead>
                <TableHead>有效期限</TableHead>
                <TableHead>付款條件</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>案件來源</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredQuotes.map((quote) => (
                <TableRow key={quote.id}>
                  <TableCell className="font-medium">{quote.id}</TableCell>
                  <TableCell>{quote.client}</TableCell>
                  <TableCell>{quote.subject}</TableCell>
                  <TableCell>NT${quote.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{quote.quoteDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{quote.validUntil}</span>
                      {quote.status === "已過期" && <AlertCircle className="h-4 w-4 text-red-500" />}
                    </div>
                  </TableCell>
                  <TableCell>{quote.paymentTerms}</TableCell>
                  <TableCell>
                    <Badge variant={statusColors[quote.status as keyof typeof statusColors]}>{quote.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{quote.source}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/quotes/${quote.id}`}>查看</Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/quotes/${quote.id}/edit`}>編輯</Link>
                      </Button>
                      {quote.status === "已過期" && (
                        <Button size="sm" asChild>
                          <Link href={`/quotes/${quote.id}/renew`}>更新</Link>
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredQuotes.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">找不到符合條件的報價單</h3>
            <p className="text-muted-foreground mb-4">請調整搜尋條件或新增報價單</p>
            <Button asChild>
              <Link href="/quotes/new">新增報價單</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
