"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, Users, FileText, DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useTranslations, useLocale } from 'next-intl'

export default function Dashboard() {
  const t = useTranslations('dashboard');
  const tCommon = useTranslations('common');
  const locale = useLocale();

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <CalendarDays className="mr-2 h-4 w-4" />
            {tCommon('todaySchedule')}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">{tCommon('overview')}</TabsTrigger>
          <TabsTrigger value="sales">{tCommon('salesStatus')}</TabsTrigger>
          <TabsTrigger value="finance">{tCommon('financeStatus')}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('totalCustomers')}</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+20.1% {t('lastMonth')}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('activeCase')}</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89</div>
                <p className="text-xs text-muted-foreground">+12 {t('thisWeekNew')}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('monthlyRevenue')}</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,450,000</div>
                <p className="text-xs text-muted-foreground">+15.2% {t('lastMonth')}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('overdueReceivables')}</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$180,000</div>
                <p className="text-xs text-muted-foreground">{t('needTracking')} 8 {t('items')}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>{t('recentImportantItems')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge variant="destructive">{t('urgent')}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">台積電案件報價截止</p>
                    <p className="text-xs text-muted-foreground">今日 17:00 前需提交</p>
                  </div>
                  <Button size="sm" asChild>
                    <Link href={`/${locale}/quotes`}>{t('handle')}</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge variant="outline">{t('reminder')}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">聯發科付款逾期</p>
                    <p className="text-xs text-muted-foreground">逾期 5 天，金額 NT$120,000</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/${locale}/payments`}>{t('collect')}</Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge>{t('meeting')}</Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">鴻海集團拜訪</p>
                    <p className="text-xs text-muted-foreground">明日 14:00 - 16:00</p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/${locale}/contacts`}>{t('view')}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>{t('quickActions')}</CardTitle>
                <CardDescription>{t('quickActionsDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" asChild>
                  <Link href={`/${locale}/customers/new`}>
                    <Users className="mr-2 h-4 w-4" />
                    {t('addCustomer')}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href={`/${locale}/cases/new`}>
                    <FileText className="mr-2 h-4 w-4" />
                    {t('createCase')}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href={`/${locale}/quotes/new`}>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    {t('makeQuote')}
                  </Link>
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline" asChild>
                  <Link href={`/${locale}/contacts/new`}>
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {t('recordContact')}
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
                <CardTitle>{t('salesPerformance')}</CardTitle>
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
                <CardTitle>{t('caseTypeDistribution')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t('realEstateAppraisal')}</span>
                    <Badge>45%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t('personalPropertyAppraisal')}</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t('intangibleAssets')}</span>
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
                <CardTitle>{t('receivablesStatus')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">{t('notOverdue')}</span>
                    <span className="text-sm font-medium">NT$1,200,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">{t('overdue1to30')}</span>
                    <span className="text-sm font-medium text-yellow-600">NT$150,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">{t('overdue30plus')}</span>
                    <span className="text-sm font-medium text-red-600">NT$30,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('monthlyCollection')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$2,100,000</div>
                <p className="text-xs text-muted-foreground">{t('targetAchievement')} 85%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('pendingInvoices')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12 {t('items')}</div>
                <p className="text-xs text-muted-foreground">{t('totalAmount')} NT$450,000</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
