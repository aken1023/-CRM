"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, Users, FileText, DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">CRM 儀表板</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <CalendarDays className="mr-2 h-4 w-4" />
            今日行程
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">總覽</TabsTrigger>
          <TabsTrigger value="sales">業務狀況</TabsTrigger>
          <TabsTrigger value="finance">財務狀況</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">總客戶數</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+20.1% 較上月</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">進行中案件</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89</div>
                <p className="text-xs text-muted-foreground">+12 本週新增</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">本月營收</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,450,000</div>
                <p className="text-xs text-muted-foreground">+15.2% 較上月</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">逾期應收</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$180,000</div>
                <p className="text-xs text-muted-foreground">需要追蹤 8 筆</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>近期重要事項</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge variant="destructive">緊急</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">台積電案件報價截止</p>
                    <p className="text-xs text-muted-foreground">今日 17:00 前需提交</p>
                  </div>
                  <Button size="sm" asChild>
                    <Link href="/quotes">處理</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge variant="outline">提醒</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">聯發科付款逾期</p>
                    <p className="text-xs text-muted-foreground">逾期 5 天，金額 NT$120,000</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/payments">催收</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge>會議</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">鴻海集團拜訪</p>
                    <p className="text-xs text-muted-foreground">明日 14:00 - 16:00</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/contacts">查看</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>快速操作</CardTitle>
                <CardDescription>常用功能快速入口</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" asChild>
                  <Link href="/customers/new">
                    <Users className="mr-2 h-4 w-4" />
                    新增客戶
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/cases/new">
                    <FileText className="mr-2 h-4 w-4" />
                    建立案件
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/quotes/new">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    製作報價
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/contacts/new">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    記錄聯繫
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>業務績效排行</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">王小明</span>
                    <span className="text-sm">NT$850,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">李小華</span>
                    <span className="text-sm">NT$720,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">張小美</span>
                    <span className="text-sm">NT$680,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>案件類型分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">不動產鑑價</span>
                    <Badge>45%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">動產鑑價</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">無形資產</span>
                    <Badge variant="outline">25%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="finance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>應收帳款狀況</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">未逾期</span>
                    <span className="text-sm font-medium">NT$1,200,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">逾期 1-30 天</span>
                    <span className="text-sm font-medium text-yellow-600">NT$150,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">逾期 30+ 天</span>
                    <span className="text-sm font-medium text-red-600">NT$30,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>本月收款</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,100,000</div>
                <p className="text-xs text-muted-foreground">目標達成率 85%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>待開發票</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12 筆</div>
                <p className="text-xs text-muted-foreground">總金額 NT$450,000</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
