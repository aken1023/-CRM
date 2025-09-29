"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, Users, FileText, DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import Link from "next/link"
import {useTranslations} from "next-intl"

export default function Dashboard() {
  const t = useTranslations("Dashboard")
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{t("title")}</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <CalendarDays className="mr-2 h-4 w-4" />
            {t("todaySchedule")}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">{t("tabs.overview")}</TabsTrigger>
          <TabsTrigger value="sales">{t("tabs.sales")}</TabsTrigger>
          <TabsTrigger value="finance">{t("tabs.finance")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t("cards.totalCustomers")}</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">{t("metrics.vsLastMonth", {percent: 20.1})}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t("cards.inProgressCases")}</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89</div>
                <p className="text-xs text-muted-foreground">{t("metrics.addedThisWeek", {count: 12})}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t("cards.monthlyRevenue")}</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,450,000</div>
                <p className="text-xs text-muted-foreground">{t("metrics.vsLastMonth", {percent: 15.2})}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t("cards.overdueReceivables")}</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$180,000</div>
                <p className="text-xs text-muted-foreground">{t("metrics.needFollowUp", {count: 8})}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>{t("section.important")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge variant="destructive">{t("section.urgent")}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t("section.tsmcQuoteDue")}</p>
                    <p className="text-xs text-muted-foreground">{t("section.submitBy", {time: "17:00"})}</p>
                  </div>
                  <Button size="sm" asChild>
                    <Link href="/quotes">{t("section.handle")}</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge variant="outline">{t("section.reminder")}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t("section.mediatekOverdue")}</p>
                    <p className="text-xs text-muted-foreground">{t("section.overdueDays", {days: 5, amount: "NT$120,000"})}</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/payments">{t("section.collect")}</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge>{t("section.meeting")}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t("section.foxconnVisit")}</p>
                    <p className="text-xs text-muted-foreground">{t("section.tomorrowTime", {time: "14:00 - 16:00"})}</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/contacts">{t("section.view")}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>{t("section.quickActions")}</CardTitle>
                <CardDescription>{t("section.quickActionsDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" asChild>
                  <Link href="/customers/new">
                    <Users className="mr-2 h-4 w-4" />
                    {t("quick.newCustomer")}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/cases/new">
                    <FileText className="mr-2 h-4 w-4" />
                    {t("quick.newCase")}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/quotes/new">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    {t("quick.newQuote")}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href="/contacts/new">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {t("quick.newContact")}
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
                <CardTitle>{t("sales.ranking")}</CardTitle>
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
                <CardTitle>{t("sales.caseType")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("sales.realEstate")}</span>
                    <Badge>45%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("sales.movable")}</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("sales.intangible")}</span>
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
                <CardTitle>{t("finance.arStatus")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">{t("finance.notOverdue")}</span>
                    <span className="text-sm font-medium">NT$1,200,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">{t("finance.overdue1to30")}</span>
                    <span className="text-sm font-medium text-yellow-600">NT$150,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">{t("finance.overdue30plus")}</span>
                    <span className="text-sm font-medium text-red-600">NT$30,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("finance.thisMonthReceipts")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,100,000</div>
                <p className="text-xs text-muted-foreground">{t("finance.achievementRate", {percent: 85})}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("finance.toInvoice")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{t("finance.totalCount", {count: 12})}</div>
                <p className="text-xs text-muted-foreground">{t("finance.totalAmount", {amount: "NT$450,000"})}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
