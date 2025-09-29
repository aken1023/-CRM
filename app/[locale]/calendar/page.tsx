"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, Clock, Plus } from "lucide-react"
import Link from "next/link"
import { format, isSameDay } from "date-fns"
import { zhTW } from "date-fns/locale"

const events = [
  {
    id: "E001",
    type: "拜訪",
    title: "台積電廠房設備鑑價討論",
    client: "台積電股份有限公司",
    contact: "張經理",
    date: new Date(2024, 0, 15),
    startTime: "14:00",
    endTime: "16:00",
    location: "台積電竹科12廠",
    status: "已確認",
    priority: "高",
    description: "討論新廠房設備鑑價需求，確認評價標的與時程",
    participants: ["王小明", "李小華"],
    reminder: "30分鐘前",
  },
  {
    id: "E002",
    type: "電話追蹤",
    title: "聯發科報價單追蹤",
    client: "聯發科技股份有限公司",
    contact: "李副理",
    date: new Date(2024, 0, 21),
    startTime: "10:00",
    endTime: "10:30",
    status: "待確認",
    priority: "中",
    description: "追蹤報價單回覆狀況，確認是否需要調整條件",
    assignee: "張小美",
    reminder: "15分鐘前",
  },
  {
    id: "E003",
    type: "合約簽署",
    title: "鴻海智慧財產權鑑價合約",
    client: "鴻海精密工業股份有限公司",
    contact: "王協理",
    date: new Date(2024, 0, 25),
    startTime: "15:00",
    endTime: "17:00",
    location: "鴻海總部",
    status: "已確認",
    priority: "高",
    description: "簽署智慧財產權鑑價合約，確認付款條件與交付時程",
    participants: ["王小明", "法務部-陳律師"],
    reminder: "1小時前",
  },
  {
    id: "E004",
    type: "催收",
    title: "ABC公司付款催收",
    client: "ABC科技股份有限公司",
    contact: "林經理",
    date: new Date(2024, 0, 22),
    startTime: "09:00",
    endTime: "09:30",
    status: "待處理",
    priority: "高",
    description: "逾期付款催收，金額NT$150,000，逾期7天",
    assignee: "財務部-劉小姐",
    reminder: "即時提醒",
  },
]

const eventTypeColors = {
  拜訪: "default",
  電話追蹤: "secondary",
  合約簽署: "default",
  催收: "destructive",
  報價截止: "destructive",
} as const

const statusColors = {
  已確認: "default",
  待確認: "secondary",
  待處理: "destructive",
  已完成: "outline",
} as const

const priorityColors = {
  高: "destructive",
  中: "secondary",
  低: "outline",
} as const

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [viewMode, setViewMode] = useState("month")
  const [filterType, setFilterType] = useState("all")

  const filteredEvents = events.filter((event) => {
    if (filterType === "all") return true
    return event.type === filterType
  })

  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter((event) => isSameDay(event.date, date))
  }

  const todayEvents = getEventsForDate(new Date())
  const selectedDateEvents = getEventsForDate(selectedDate)

  const upcomingEvents = filteredEvents
    .filter((event) => event.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5)

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">行事曆</h2>
          <p className="text-muted-foreground">客戶互動與重要事項排程</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="事件類型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部類型</SelectItem>
              <SelectItem value="拜訪">拜訪</SelectItem>
              <SelectItem value="電話追蹤">電話追蹤</SelectItem>
              <SelectItem value="合約簽署">合約簽署</SelectItem>
              <SelectItem value="催收">催收</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild>
            <Link href="/calendar/new">
              <Plus className="mr-2 h-4 w-4" />
              新增行程
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* 日曆檢視 */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{format(selectedDate, "yyyy年 MMMM", { locale: zhTW })}</CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("month")}
                >
                  月檢視
                </Button>
                <Button
                  variant={viewMode === "week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("week")}
                >
                  週檢視
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              locale={zhTW}
              className="rounded-md border"
              components={{
                DayContent: ({ date }) => {
                  const dayEvents = getEventsForDate(date)
                  return (
                    <div className="relative w-full h-full">
                      <div>{date.getDate()}</div>
                      {dayEvents.length > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 flex justify-center">
                          <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                        </div>
                      )}
                    </div>
                  )
                },
              }}
            />
          </CardContent>
        </Card>

        {/* 今日行程 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarDays className="h-5 w-5" />
              <span>今日行程</span>
            </CardTitle>
            <CardDescription>{format(new Date(), "PPP", { locale: zhTW })}</CardDescription>
          </CardHeader>
          <CardContent>
            {todayEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">今日無安排行程</p>
            ) : (
              <div className="space-y-3">
                {todayEvents.map((event) => (
                  <div key={event.id} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge variant={eventTypeColors[event.type as keyof typeof eventTypeColors]}>
                          {event.type}
                        </Badge>
                        <Badge
                          variant={priorityColors[event.priority as keyof typeof priorityColors]}
                          className="text-xs"
                        >
                          {event.priority}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {event.startTime} - {event.endTime}
                      </div>
                    </div>
                    <h4 className="font-medium text-sm mb-1">{event.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{event.client}</p>
                    {event.location && <p className="text-xs text-muted-foreground">{event.location}</p>}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="selected" className="space-y-4">
        <TabsList>
          <TabsTrigger value="selected">選定日期行程</TabsTrigger>
          <TabsTrigger value="upcoming">近期行程</TabsTrigger>
          <TabsTrigger value="overdue">逾期待辦</TabsTrigger>
        </TabsList>

        <TabsContent value="selected" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{format(selectedDate, "PPP", { locale: zhTW })} 的行程</CardTitle>
              <CardDescription>共 {selectedDateEvents.length} 項行程</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedDateEvents.length === 0 ? (
                <div className="text-center py-8">
                  <CalendarDays className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">此日期無安排行程</h3>
                  <p className="text-muted-foreground mb-4">點擊新增行程來安排客戶拜訪或重要事項</p>
                  <Button asChild>
                    <Link href="/calendar/new">新增行程</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedDateEvents.map((event) => (
                    <div key={event.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Badge variant={eventTypeColors[event.type as keyof typeof eventTypeColors]}>
                            {event.type}
                          </Badge>
                          <Badge variant={statusColors[event.status as keyof typeof statusColors]}>
                            {event.status}
                          </Badge>
                          <Badge variant={priorityColors[event.priority as keyof typeof priorityColors]}>
                            {event.priority}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <Clock className="inline h-4 w-4 mr-1" />
                          {event.startTime} - {event.endTime}
                        </div>
                      </div>

                      <h3 className="font-semibold text-lg mb-2">{event.title}</h3>

                      <div className="grid gap-2 text-sm text-muted-foreground mb-3">
                        <div>客戶：{event.client}</div>
                        <div>聯絡人：{event.contact}</div>
                        {event.location && <div>地點：{event.location}</div>}
                        {event.participants && <div>參與人員：{event.participants.join(", ")}</div>}
                      </div>

                      {event.description && <p className="text-sm text-muted-foreground mb-3">{event.description}</p>}

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">提醒：{event.reminder}</div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" asChild>
                            <Link href={`/calendar/${event.id}`}>查看詳情</Link>
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <Link href={`/calendar/${event.id}/edit`}>編輯</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>近期行程</CardTitle>
              <CardDescription>接下來的重要行程安排</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="text-center">
                        <div className="text-sm font-medium">{format(event.date, "MM/dd")}</div>
                        <div className="text-xs text-muted-foreground">{event.startTime}</div>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge
                            variant={eventTypeColors[event.type as keyof typeof eventTypeColors]}
                            className="text-xs"
                          >
                            {event.type}
                          </Badge>
                          <Badge
                            variant={priorityColors[event.priority as keyof typeof priorityColors]}
                            className="text-xs"
                          >
                            {event.priority}
                          </Badge>
                        </div>
                        <h4 className="font-medium text-sm">{event.title}</h4>
                        <p className="text-xs text-muted-foreground">{event.client}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/calendar/${event.id}`}>查看</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overdue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-red-500" />
                <span>逾期待辦</span>
              </CardTitle>
              <CardDescription>需要立即處理的逾期事項</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {events
                  .filter((event) => event.date < new Date() && event.status !== "已完成")
                  .map((event) => (
                    <div key={event.id} className="p-3 border border-red-200 rounded-lg bg-red-50">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge variant="destructive">{event.type}</Badge>
                          <Badge variant="outline" className="text-red-600">
                            逾期
                          </Badge>
                        </div>
                        <div className="text-xs text-red-600">
                          逾期 {Math.ceil((new Date().getTime() - event.date.getTime()) / (1000 * 60 * 60 * 24))} 天
                        </div>
                      </div>
                      <h4 className="font-medium text-sm mb-1">{event.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{event.client}</p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="destructive" asChild>
                          <Link href={`/calendar/${event.id}`}>立即處理</Link>
                        </Button>
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/calendar/${event.id}/reschedule`}>重新安排</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
