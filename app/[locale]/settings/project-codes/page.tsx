"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectCodeGenerator, type ProjectType } from "@/lib/project-code-generator"
import { Search, Settings, Hash, FileText, RotateCcw } from "lucide-react"
import Link from "next/link"

// 模擬專案代碼歷史數據
const projectCodeHistory = [
  {
    id: "PCH001",
    projectCode: "P2024RE015",
    type: "RE" as ProjectType,
    year: 2024,
    sequence: 15,
    createdAt: new Date("2024-01-15"),
    createdBy: "王小明",
    caseId: "P2024001",
    status: "completed" as const,
    caseName: "台積電竹科12廠設備",
  },
  {
    id: "PCH002",
    projectCode: "P2024PE008",
    type: "PE" as ProjectType,
    year: 2024,
    sequence: 8,
    createdAt: new Date("2024-01-18"),
    createdBy: "李小華",
    caseId: "P2024002",
    status: "completed" as const,
    caseName: "聯發科生產設備",
  },
  {
    id: "PCH003",
    projectCode: "P2024IP003",
    type: "IP" as ProjectType,
    year: 2024,
    sequence: 3,
    createdAt: new Date("2024-01-20"),
    createdBy: "張小美",
    status: "active" as const,
  },
]

// 模擬統計數據
const codeStatistics = {
  2024: {
    RE: { total: 15, completed: 12, active: 3 },
    PE: { total: 8, completed: 6, active: 2 },
    IP: { total: 3, completed: 1, active: 2 },
    OT: { total: 1, completed: 1, active: 0 },
  },
  2023: {
    RE: { total: 28, completed: 28, active: 0 },
    PE: { total: 15, completed: 15, active: 0 },
    IP: { total: 8, completed: 8, active: 0 },
    OT: { total: 3, completed: 3, active: 0 },
  },
}

export default function ProjectCodesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterYear, setFilterYear] = useState("2024")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredHistory = projectCodeHistory.filter((item) => {
    const matchesSearch =
      item.projectCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.createdBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.caseName && item.caseName.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesYear = filterYear === "all" || item.year.toString() === filterYear
    const matchesType = filterType === "all" || item.type === filterType
    const matchesStatus = filterStatus === "all" || item.status === filterStatus

    return matchesSearch && matchesYear && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "active":
        return "secondary"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "已完成"
      case "active":
        return "使用中"
      case "cancelled":
        return "已取消"
      default:
        return "未知"
    }
  }

  const getTypeColor = (type: ProjectType) => {
    switch (type) {
      case "RE":
        return "blue"
      case "PE":
        return "green"
      case "IP":
        return "purple"
      case "OT":
        return "gray"
      default:
        return "gray"
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">專案代碼管理</h2>
          <p className="text-muted-foreground">管理和追蹤所有專案代碼的使用狀況</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            返回設定
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">總覽統計</TabsTrigger>
          <TabsTrigger value="history">使用歷史</TabsTrigger>
          <TabsTrigger value="generator">代碼生成器</TabsTrigger>
          <TabsTrigger value="settings">編號設定</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">本年度總案件</CardTitle>
                <Hash className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">27</div>
                <p className="text-xs text-muted-foreground">較去年同期 +8</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">進行中案件</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">7</div>
                <p className="text-xs text-muted-foreground">需要追蹤</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">不動產案件</CardTitle>
                <Badge className="bg-blue-100 text-blue-800">RE</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15</div>
                <p className="text-xs text-muted-foreground">佔總案件 55.6%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">動產案件</CardTitle>
                <Badge className="bg-green-100 text-green-800">PE</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">佔總案件 29.6%</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>2024年度案件類型分布</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(codeStatistics[2024]).map(([type, stats]) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant="outline"
                        className={`bg-${getTypeColor(type as ProjectType)}-100 text-${getTypeColor(type as ProjectType)}-800`}
                      >
                        {type}
                      </Badge>
                      <span className="text-sm">{ProjectCodeGenerator.getTypeName(type as ProjectType)}</span>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-medium">總計: {stats.total}</div>
                      <div className="text-muted-foreground">
                        完成: {stats.completed} | 進行: {stats.active}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>年度比較</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>2024年 (至今)</span>
                    <span className="font-medium">27 案</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: "50%" }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>2023年 (全年)</span>
                    <span className="font-medium">54 案</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gray-600 h-2 rounded-full" style={{ width: "100%" }}></div>
                  </div>
                </div>

                <div className="pt-2 text-xs text-muted-foreground">預估2024年全年可達 54 案，與去年持平</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="搜尋專案代碼、建立者或案件名稱..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>

            <Select value={filterYear} onValueChange={setFilterYear}>
              <SelectTrigger className="w-24">
                <SelectValue placeholder="年度" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="類型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部類型</SelectItem>
                <SelectItem value="RE">不動產</SelectItem>
                <SelectItem value="PE">動產</SelectItem>
                <SelectItem value="IP">無形資產</SelectItem>
                <SelectItem value="OT">其他</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="狀態" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部狀態</SelectItem>
                <SelectItem value="completed">已完成</SelectItem>
                <SelectItem value="active">使用中</SelectItem>
                <SelectItem value="cancelled">已取消</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>專案代碼使用歷史</CardTitle>
              <CardDescription>共 {filteredHistory.length} 筆記錄</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>專案代碼</TableHead>
                    <TableHead>類型</TableHead>
                    <TableHead>建立時間</TableHead>
                    <TableHead>建立者</TableHead>
                    <TableHead>關聯案件</TableHead>
                    <TableHead>狀態</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono font-medium">{item.projectCode}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`bg-${getTypeColor(item.type)}-100 text-${getTypeColor(item.type)}-800`}
                        >
                          {item.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.createdAt.toLocaleDateString()}</TableCell>
                      <TableCell>{item.createdBy}</TableCell>
                      <TableCell>
                        {item.caseId ? (
                          <Link href={`/cases/${item.caseId}`} className="text-blue-600 hover:underline">
                            {item.caseName || item.caseId}
                          </Link>
                        ) : (
                          <span className="text-muted-foreground">未關聯</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(item.status) as any}>{getStatusText(item.status)}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            查看
                          </Button>
                          {item.status === "active" && (
                            <Button size="sm" variant="outline">
                              取消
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
        </TabsContent>

        <TabsContent value="generator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>專案代碼生成器</CardTitle>
              <CardDescription>手動生成和預覽專案代碼</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>專案類型</Label>
                  <Select defaultValue="RE">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ProjectCodeGenerator.getAllTypes().map((type) => (
                        <SelectItem key={type.code} value={type.code}>
                          {type.code} - {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>年份</Label>
                  <Select defaultValue="2024">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>預覽代碼</Label>
                  <Input value="P2024RE016" readOnly className="font-mono bg-gray-50" />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button>
                  <Hash className="mr-2 h-4 w-4" />
                  生成代碼
                </Button>
                <Button variant="outline">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  重新生成
                </Button>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">代碼格式說明</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <div>
                    <strong>P</strong> - 專案前綴 (Project)
                  </div>
                  <div>
                    <strong>2024</strong> - 年份
                  </div>
                  <div>
                    <strong>RE</strong> - 類型代碼 (RE:不動產, PE:動產, IP:無形資產, OT:其他)
                  </div>
                  <div>
                    <strong>016</strong> - 流水號 (3位數，自動遞增)
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>編號規則設定</CardTitle>
              <CardDescription>自訂專案代碼的生成規則</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="prefix">專案前綴</Label>
                  <Input id="prefix" defaultValue="P" placeholder="例如：P, PROJ" />
                  <p className="text-xs text-muted-foreground">建議使用1-4個英文字母</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sequenceLength">流水號位數</Label>
                  <Select defaultValue="3">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2位數 (01-99)</SelectItem>
                      <SelectItem value="3">3位數 (001-999)</SelectItem>
                      <SelectItem value="4">4位數 (0001-9999)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>類型代碼設定</Label>
                <div className="space-y-3">
                  {ProjectCodeGenerator.getAllTypes().map((type) => (
                    <div key={type.code} className="flex items-center space-x-4 p-3 border rounded-lg">
                      <div className="w-16">
                        <Input defaultValue={type.code} className="text-center font-mono" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm">{type.name}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">範例: P2024{type.code}001</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>年度重置設定</Label>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">每年1月1日自動重置流水號為001</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button>儲存設定</Button>
                <Button variant="outline">重置為預設</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
