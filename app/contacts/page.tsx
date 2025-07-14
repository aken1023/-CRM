"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Plus,
  MessageSquare,
  Calendar,
  Phone,
  Mail,
  Users,
  Building2,
  FileText,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const contacts = [
  {
    id: "CT001",
    type: "拜訪紀錄",
    visitDate: "2024-01-15",
    visitTime: "14:00-16:00",

    // 客戶主檔資訊
    client: {
      id: "C001",
      companyName: "台積電股份有限公司",
      taxId: "12345678",
      address: "新竹市力行六路8號",
      category: "私人",
      contactPerson: {
        name: "張經理",
        title: "業務經理",
        mobile: "0912-345-678",
        email: "zhang@tsmc.com",
      },
      industry: "半導體製造業",
      listingStatus: "上市",
      accountant: "資誠聯合會計師事務所",
      source: "既有關係",
      level: "A",
    },

    // 案件主檔資訊
    case: {
      id: "P2024001",
      subject: "竹科12廠生產設備",
      purpose: "交易使用",
      baseDate: "2024-01-15",
      commissionDate: "2024-01-10",
      deliveryDate: "2024-02-15",
      status: "已簽約",
      paymentStage: "一期",
      amount: {
        taxIncluded: 550000,
        taxExcluded: 500000,
      },
      paymentMethod: "匯款",
      invoice: {
        number: "AA12345678",
        issueDate: "2024-01-20",
      },
    },

    // 報價單資訊
    quote: {
      id: "Q2024001",
      content: "竹科12廠生產設備鑑價服務",
      quoteDate: "2024-01-05",
      validUntil: "2024-02-05",
      amount: 500000,
    },

    subject: "Q1鑑價需求討論",
    content: "討論新廠房設備鑑價需求，確認評價標的與時程安排。客戶表示急需完成，希望能在2月底前交付報告。",
    status: "已完成",
    priority: "高",
    assignee: "王小明",
  },
  {
    id: "CT002",
    type: "電話紀錄",
    visitDate: "2024-01-18",
    visitTime: "10:30",

    client: {
      id: "C002",
      companyName: "聯發科技股份有限公司",
      taxId: "87654321",
      address: "新竹市公道五路二段180號",
      category: "私人",
      contactPerson: {
        name: "李副理",
        title: "財務副理",
        mobile: "0923-456-789",
        email: "li@mediatek.com",
      },
      industry: "IC設計業",
      listingStatus: "上市",
      accountant: "安永聯合會計師事務所",
      source: "官網詢問",
      level: "A",
    },

    case: {
      id: "P2024002",
      subject: "新竹總部大樓",
      purpose: "財務報表",
      baseDate: "2024-01-20",
      commissionDate: "2024-01-18",
      deliveryDate: "2024-02-20",
      status: "洽談中",
      paymentStage: "未簽約",
      amount: {
        taxIncluded: 880000,
        taxExcluded: 800000,
      },
      paymentMethod: "分期付款",
      invoice: {
        number: "",
        issueDate: "",
      },
    },

    quote: {
      id: "Q2024002",
      content: "新竹總部大樓不動產鑑價",
      quoteDate: "2024-01-15",
      validUntil: "2024-02-15",
      amount: 800000,
    },

    subject: "報價單詢問與預算確認",
    content: "李副理來電詢問報價單進度，表示董事會下週開會需要確認預算。討論付款方式調整為分期付款。",
    status: "待追蹤",
    priority: "中",
    assignee: "張小美",
  },
]

function ContactCard({ contact }: { contact: (typeof contacts)[0] }) {
  const getTypeColor = (type: string) => {
    if (type === "拜訪紀錄") return "default"
    if (type === "電話紀錄") return "secondary"
    return "outline"
  }

  const getStatusColor = (status: string) => {
    if (status === "已完成") return "secondary"
    if (status === "待追蹤") return "destructive"
    return "default"
  }

  const getCaseStatusColor = (status: string) => {
    if (status === "已完成") return "default"
    if (status === "已簽約") return "secondary"
    if (status === "洽談中") return "outline"
    return "destructive"
  }

  const getTypeIcon = (type: string) => {
    if (type === "拜訪紀錄") return Users
    if (type === "電話紀錄") return Phone
    return Mail
  }

  const TypeIcon = getTypeIcon(contact.type)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-2 sm:space-y-0">
          <div className="space-y-2 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <CardTitle className="text-lg">{contact.subject}</CardTitle>
              <div className="flex flex-wrap gap-1">
                <Badge variant={getTypeColor(contact.type) as any} className="flex items-center space-x-1">
                  <TypeIcon className="h-3 w-3" />
                  <span>{contact.type}</span>
                </Badge>
                <Badge variant={getStatusColor(contact.status) as any}>{contact.status}</Badge>
                <Badge variant={getCaseStatusColor(contact.case.status) as any}>{contact.case.status}</Badge>
              </div>
            </div>
            <CardDescription>
              {contact.client.companyName} • {contact.client.contactPerson.name} ({contact.client.contactPerson.title})
            </CardDescription>
          </div>

          <div className="text-right text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>
                {contact.visitDate} {contact.visitTime}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 客戶資訊區塊 */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <Building2 className="h-4 w-4" />
              <span>客戶資訊</span>
            </h4>
            <div className="text-xs text-muted-foreground space-y-1 pl-5">
              <div>統編: {contact.client.taxId}</div>
              <div>地址: {contact.client.address}</div>
              <div>產業: {contact.client.industry}</div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="text-xs">
                  {contact.client.listingStatus}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {contact.client.level}級客戶
                </Badge>
              </div>
              <div>來源: {contact.client.source}</div>
              <div>簽證會計師: {contact.client.accountant}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>聯絡人資訊</span>
            </h4>
            <div className="text-xs text-muted-foreground space-y-1 pl-5">
              <div>
                {contact.client.contactPerson.name} - {contact.client.contactPerson.title}
              </div>
              <div>手機: {contact.client.contactPerson.mobile}</div>
              <div>Email: {contact.client.contactPerson.email}</div>
            </div>
          </div>
        </div>

        {/* 案件資訊區塊 */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <FileText className="h-4 w-4" />
              <span>案件資訊</span>
            </h4>
            <div className="text-xs text-muted-foreground space-y-1 pl-5">
              <div>案件編號: {contact.case.id}</div>
              <div>評價標的: {contact.case.subject}</div>
              <div>評價目的: {contact.case.purpose}</div>
              <div>評價基準日: {contact.case.baseDate}</div>
              <div>委託日期: {contact.case.commissionDate}</div>
              <div>交付日期: {contact.case.deliveryDate}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <DollarSign className="h-4 w-4" />
              <span>金額資訊</span>
            </h4>
            <div className="text-xs text-muted-foreground space-y-1 pl-5">
              <div>含稅金額: NT${contact.case.amount.taxIncluded.toLocaleString()}</div>
              <div>未稅金額: NT${contact.case.amount.taxExcluded.toLocaleString()}</div>
              <div>付款階段: {contact.case.paymentStage}</div>
              <div>付款方式: {contact.case.paymentMethod}</div>
              {contact.case.invoice.number && (
                <div>
                  發票號碼: {contact.case.invoice.number} ({contact.case.invoice.issueDate})
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 報價單資訊 */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">報價單資訊</h4>
          <div className="text-xs text-muted-foreground pl-5 space-y-1">
            <div>報價編號: {contact.quote.id}</div>
            <div>報價內容: {contact.quote.content}</div>
            <div>報價日期: {contact.quote.quoteDate}</div>
            <div>有效期限: {contact.quote.validUntil}</div>
            <div>報價金額: NT${contact.quote.amount.toLocaleString()}</div>
          </div>
        </div>

        {/* 聯繫內容 */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">聯繫內容</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{contact.content}</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pt-2 border-t">
          <div className="text-sm text-muted-foreground">
            負責人: {contact.assignee} • 優先級: {contact.priority}
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <Button size="sm" variant="outline" asChild className="bg-transparent">
              <Link href={`/contacts/${contact.id}`}>查看詳情</Link>
            </Button>
            <Button size="sm" variant="outline" asChild className="bg-transparent">
              <Link href={`/contacts/${contact.id}/edit`}>編輯</Link>
            </Button>
            <Button size="sm" variant="outline" asChild className="bg-transparent">
              <Link href={`/cases/${contact.case.id}`}>查看案件</Link>
            </Button>
            {contact.status === "待追蹤" && (
              <Button size="sm" asChild>
                <Link href={`/contacts/new?followUp=${contact.id}`}>建立追蹤</Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterLevel, setFilterLevel] = useState("all")

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.client.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.client.contactPerson.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.case.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || contact.type === filterType
    const matchesStatus = filterStatus === "all" || contact.status === filterStatus
    const matchesLevel = filterLevel === "all" || contact.client.level === filterLevel

    return matchesSearch && matchesType && matchesStatus && matchesLevel
  })

  return (
    <div className="flex-1 space-y-4 p-2 sm:p-4 md:p-6 lg:p-8 pt-4 sm:pt-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">聯繫紀錄</h2>
          <p className="text-sm sm:text-base text-muted-foreground">客戶互動與案件追蹤管理</p>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link href="/contacts/new">
            <Plus className="mr-2 h-4 w-4" />
            新增聯繫紀錄
          </Link>
        </Button>
      </div>

      {/* 篩選區域 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-1 w-full sm:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶、聯絡人、案件編號..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="聯繫類型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部類型</SelectItem>
              <SelectItem value="拜訪紀錄">拜訪紀錄</SelectItem>
              <SelectItem value="電話紀錄">電話紀錄</SelectItem>
              <SelectItem value="Email紀錄">Email紀錄</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="處理狀態" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部狀態</SelectItem>
              <SelectItem value="已完成">已完成</SelectItem>
              <SelectItem value="待追蹤">待追蹤</SelectItem>
              <SelectItem value="處理中">處理中</SelectItem>
            </SelectContent>
          </Select>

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
        </div>
      </div>

      {/* Contact Cards */}
      <div className="space-y-4">
        {filteredContacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8 sm:py-12 px-4">
            <MessageSquare className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-medium mb-2 text-center">找不到符合條件的聯繫紀錄</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 text-center max-w-md">
              請調整搜尋條件或新增聯繫紀錄
            </p>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/contacts/new">
                <Plus className="mr-2 h-4 w-4" />
                新增聯繫紀錄
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
