"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  DollarSign,
  User,
  Edit,
  MessageSquare,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

// 模擬客戶詳細資料
const customerDetail = {
  id: "C001",
  name: "台積電股份有限公司",
  englishName: "Taiwan Semiconductor Manufacturing Company",
  taxId: "12345678",
  category: "企業",
  shortName: "台積電",
  industry: "半導體製造業",
  level: "A",
  source: "既有關係",
  establishedDate: "1987-02-21",
  website: "https://www.tsmc.com",

  // 聯絡資訊
  addresses: [
    {
      type: "總公司",
      address: "新竹市力行六路8號",
      isPrimary: true,
    },
    {
      type: "台北辦事處",
      address: "台北市信義區松仁路89號",
      isPrimary: false,
    },
  ],

  contacts: [
    {
      name: "張經理",
      title: "業務經理",
      phone: "02-1234-5678",
      mobile: "0912-345-678",
      email: "zhang@tsmc.com",
      isPrimary: true,
    },
    {
      name: "李副理",
      title: "財務副理",
      phone: "02-1234-5679",
      mobile: "0923-456-789",
      email: "li@tsmc.com",
      isPrimary: false,
    },
  ],

  // 分類屬性
  companySize: "大型企業",
  region: "新竹縣市",
  listingStatus: "上市",
  accountant: "資誠聯合會計師事務所",
  referrer: "",
  tags: ["上市公司", "半導體龍頭", "重點客戶"],

  // 其他資訊
  capital: 259000000, // 資本額(萬元)
  employees: 75000,
  revenue: 7540000, // 年營業額(萬元)
  assignee: "王小明",
  businessScope: "積體電路製造、封裝及測試業務",
  notes: "台灣最大的半導體製造公司，全球晶圓代工龍頭",

  // 合作歷史
  firstContact: "2020-03-15",
  firstCase: "2020-04-01",
  totalCases: 12,
  totalAmount: 2500000,

  // 信用狀況
  creditRating: "優良",
  paymentTerm: "月結30天",
  creditLimit: 500, // 信用額度(萬元)

  // 統計資料
  stats: {
    totalValue: 2500000,
    cases: 12,
    completedCases: 10,
    ongoingCases: 2,
    averageAmount: 208333,
    lastContactDate: "2024-01-15",
  },
}

// 模擬案件歷史
const caseHistory = [
  {
    id: "P2024001",
    subject: "竹科12廠生產設備",
    purpose: "抵押擔保",
    amount: 500000,
    status: "已完成",
    commissionDate: "2024-01-10",
    deliveryDate: "2024-02-15",
    paymentStatus: "已付款",
  },
  {
    id: "P2023005",
    subject: "南科廠房建物",
    purpose: "財務報表",
    amount: 800000,
    status: "已完成",
    commissionDate: "2023-11-15",
    deliveryDate: "2023-12-20",
    paymentStatus: "已付款",
  },
  {
    id: "P2023003",
    subject: "研發設備組合",
    purpose: "保險理賠",
    amount: 350000,
    status: "已完成",
    commissionDate: "2023-08-10",
    deliveryDate: "2023-09-15",
    paymentStatus: "已付款",
  },
]

// 模擬聯繫紀錄
const contactHistory = [
  {
    id: "CT001",
    type: "拜訪紀錄",
    date: "2024-01-15",
    subject: "Q1鑑價需求討論",
    content: "討論新廠房設備鑑價需求，預計金額500萬",
    assignee: "王小明",
    status: "已完成",
  },
  {
    id: "CT002",
    type: "電話紀錄",
    date: "2024-01-08",
    subject: "年度合作計畫確認",
    content: "確認2024年度預計委託案件數量與預算",
    assignee: "王小明",
    status: "已完成",
  },
]

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="space-y-1">
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-bold">{customerDetail.name}</h1>
            <Badge variant={customerDetail.level === "A" ? "default" : "secondary"}>{customerDetail.level}級客戶</Badge>
            <Badge variant="outline">{customerDetail.category}</Badge>
          </div>
          <p className="text-muted-foreground">{customerDetail.englishName}</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" asChild>
            <Link href={`/customers/${customerDetail.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              編輯客戶
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/contacts/new?customer=${customerDetail.id}`}>
              <MessageSquare className="mr-2 h-4 w-4" />
              新增聯繫
            </Link>
          </Button>
        </div>
      </div>

      {/* 統計卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">累計委託金額</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">NT${customerDetail.stats.totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              平均每案 NT${customerDetail.stats.averageAmount.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">案件統計</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customerDetail.stats.cases}</div>
            <p className="text-xs text-muted-foreground">
              已完成 {customerDetail.stats.completedCases} • 進行中 {customerDetail.stats.ongoingCases}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">最後聯繫</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customerDetail.stats.lastContactDate}</div>
            <p className="text-xs text-muted-foreground">拜訪紀錄</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">信用評等</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{customerDetail.creditRating}</div>
            <p className="text-xs text-muted-foreground">{customerDetail.paymentTerm}</p>
          </CardContent>
        </Card>
      </div>

      {/* 詳細資訊 */}
      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="basic">基本資料</TabsTrigger>
          <TabsTrigger value="contacts">聯絡資訊</TabsTrigger>
          <TabsTrigger value="cases">案件歷史</TabsTrigger>
          <TabsTrigger value="communications">聯繫紀錄</TabsTrigger>
          <TabsTrigger value="additional">其他資訊</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Building2 className="h-5 w-5" />
                  <span>公司基本資料</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">統一編號:</span>
                    <span className="font-medium">{customerDetail.taxId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">客戶類別:</span>
                    <Badge variant="outline">{customerDetail.category}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">產業類別:</span>
                    <span className="font-medium">{customerDetail.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">公司規模:</span>
                    <span className="font-medium">{customerDetail.companySize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">成立日期:</span>
                    <span className="font-medium">{customerDetail.establishedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">上市狀態:</span>
                    <Badge>{customerDetail.listingStatus}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">所在地區:</span>
                    <span className="font-medium">{customerDetail.region}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">客戶來源:</span>
                    <span className="font-medium">{customerDetail.source}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>經營資訊</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">資本額:</span>
                    <span className="font-medium">NT${customerDetail.capital.toLocaleString()}萬</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">員工人數:</span>
                    <span className="font-medium">{customerDetail.employees.toLocaleString()}人</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">年營業額:</span>
                    <span className="font-medium">NT${customerDetail.revenue.toLocaleString()}萬</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">負責業務:</span>
                    <span className="font-medium">{customerDetail.assignee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">簽證會計師:</span>
                    <span className="font-medium">{customerDetail.accountant}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">信用額度:</span>
                    <span className="font-medium">NT${customerDetail.creditLimit}萬</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>營業項目</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{customerDetail.businessScope}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>特殊標籤</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {customerDetail.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>聯絡地址</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {customerDetail.addresses.map((address, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{address.type}</span>
                      {address.isPrimary && <Badge variant="default">主要</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{address.address}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>聯絡人</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {customerDetail.contacts.map((contact, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-medium">{contact.name}</span>
                        <span className="text-sm text-muted-foreground ml-2">({contact.title})</span>
                      </div>
                      {contact.isPrimary && <Badge variant="default">主要聯絡人</Badge>}
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>{contact.phone}</span>
                        <span>•</span>
                        <span>{contact.mobile}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>{contact.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cases" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>案件歷史</CardTitle>
              <CardDescription>共 {caseHistory.length} 筆案件</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>案件編號</TableHead>
                    <TableHead>評價標的</TableHead>
                    <TableHead>評價目的</TableHead>
                    <TableHead>委託金額</TableHead>
                    <TableHead>委託日期</TableHead>
                    <TableHead>交付日期</TableHead>
                    <TableHead>案件狀態</TableHead>
                    <TableHead>付款狀態</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {caseHistory.map((case_) => (
                    <TableRow key={case_.id}>
                      <TableCell className="font-medium">{case_.id}</TableCell>
                      <TableCell>{case_.subject}</TableCell>
                      <TableCell>{case_.purpose}</TableCell>
                      <TableCell>NT${case_.amount.toLocaleString()}</TableCell>
                      <TableCell>{case_.commissionDate}</TableCell>
                      <TableCell>{case_.deliveryDate}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{case_.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">{case_.paymentStatus}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>聯繫紀錄</CardTitle>
              <CardDescription>最近的客戶互動紀錄</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactHistory.map((contact) => (
                <div key={contact.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{contact.type}</Badge>
                      <Badge variant="secondary">{contact.status}</Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{contact.date}</span>
                  </div>
                  <h4 className="font-medium mb-2">{contact.subject}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{contact.content}</p>
                  <div className="text-xs text-muted-foreground">負責人: {contact.assignee}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="additional" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>備註資訊</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{customerDetail.notes}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>合作歷史</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">首次接觸:</span>
                    <span className="font-medium">{customerDetail.firstContact}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">首次委託:</span>
                    <span className="font-medium">{customerDetail.firstCase}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">累計案件:</span>
                    <span className="font-medium">{customerDetail.totalCases} 件</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">累計金額:</span>
                    <span className="font-medium">NT${customerDetail.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
