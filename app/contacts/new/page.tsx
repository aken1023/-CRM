"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, Plus, X, Upload, Users, Phone, Mail } from "lucide-react"
import { format } from "date-fns"
import { zhTW } from "date-fns/locale"
import Link from "next/link"

export default function NewContactPage() {
  const [contactType, setContactType] = useState("拜訪紀錄")
  const [date, setDate] = useState<Date>()
  const [followUpDate, setFollowUpDate] = useState<Date>()
  const [participants, setParticipants] = useState<string[]>([])
  const [newParticipant, setNewParticipant] = useState("")
  const [meetingPoints, setMeetingPoints] = useState<string[]>([])
  const [newMeetingPoint, setNewMeetingPoint] = useState("")
  const [customerNeeds, setCustomerNeeds] = useState<string[]>([])
  const [ourResponses, setOurResponses] = useState<string[]>([])
  const [attachments, setAttachments] = useState<string[]>([])

  const addParticipant = () => {
    if (newParticipant.trim()) {
      setParticipants([...participants, newParticipant.trim()])
      setNewParticipant("")
    }
  }

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index))
  }

  const addMeetingPoint = () => {
    if (newMeetingPoint.trim()) {
      setMeetingPoints([...meetingPoints, newMeetingPoint.trim()])
      setNewMeetingPoint("")
    }
  }

  const removeMeetingPoint = (index: number) => {
    setMeetingPoints(meetingPoints.filter((_, i) => i !== index))
  }

  const addCustomerNeed = () => {
    setCustomerNeeds([...customerNeeds, ""])
  }

  const updateCustomerNeed = (index: number, value: string) => {
    const updated = [...customerNeeds]
    updated[index] = value
    setCustomerNeeds(updated)
  }

  const removeCustomerNeed = (index: number) => {
    setCustomerNeeds(customerNeeds.filter((_, i) => i !== index))
  }

  const addOurResponse = () => {
    setOurResponses([...ourResponses, ""])
  }

  const updateOurResponse = (index: number, value: string) => {
    const updated = [...ourResponses]
    updated[index] = value
    setOurResponses(updated)
  }

  const removeOurResponse = (index: number) => {
    setOurResponses(ourResponses.filter((_, i) => i !== index))
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">新增聯繫紀錄</h2>
          <p className="text-muted-foreground">記錄客戶互動與追蹤事項</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/contacts">返回列表</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>聯繫紀錄資訊</CardTitle>
          <CardDescription>請填寫完整的聯繫紀錄資訊</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs value={contactType} onValueChange={setContactType}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="拜訪紀錄" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>拜訪紀錄</span>
              </TabsTrigger>
              <TabsTrigger value="電話紀錄" className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>電話紀錄</span>
              </TabsTrigger>
              <TabsTrigger value="Email紀錄" className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Email紀錄</span>
              </TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-6">
              {/* 基本資訊 */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="client">客戶名稱</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="選擇客戶" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="C001">台積電股份有限公司</SelectItem>
                      <SelectItem value="C002">聯發科技股份有限公司</SelectItem>
                      <SelectItem value="C003">鴻海精密工業股份有限公司</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">聯絡人</Label>
                  <Input id="contact" placeholder="聯絡人姓名" />
                </div>

                <div className="space-y-2">
                  <Label>聯繫日期</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: zhTW }) : "選擇日期"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">聯繫時間</Label>
                  <Input id="time" placeholder="例：14:00-16:00" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">聯繫主題</Label>
                <Input id="subject" placeholder="請輸入聯繫主題" />
              </div>

              {/* 聯繫內容 */}
              <div className="space-y-2">
                <Label htmlFor="content">聯繫內容</Label>
                <Textarea id="content" placeholder="請詳細描述聯繫內容..." rows={4} />
              </div>

              {/* 拜訪紀錄專用欄位 */}
              <TabsContent value="拜訪紀錄" className="space-y-6 mt-0">
                <div className="space-y-2">
                  <Label htmlFor="location">會議地點</Label>
                  <Input id="location" placeholder="會議地點" />
                </div>

                <div className="space-y-2">
                  <Label>參與人員</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={newParticipant}
                      onChange={(e) => setNewParticipant(e.target.value)}
                      placeholder="新增參與人員"
                      onKeyPress={(e) => e.key === "Enter" && addParticipant()}
                    />
                    <Button type="button" onClick={addParticipant}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {participants.map((participant, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                        <span>{participant}</span>
                        <button onClick={() => removeParticipant(index)} className="ml-1">
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>會議重點</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={newMeetingPoint}
                      onChange={(e) => setNewMeetingPoint(e.target.value)}
                      placeholder="新增會議重點"
                      onKeyPress={(e) => e.key === "Enter" && addMeetingPoint()}
                    />
                    <Button type="button" onClick={addMeetingPoint}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-2 mt-2">
                    {meetingPoints.map((point, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 border rounded">
                        <span className="flex-1">{point}</span>
                        <button onClick={() => removeMeetingPoint(index)}>
                          <X className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* 電話紀錄專用欄位 */}
              <TabsContent value="電話紀錄" className="space-y-6 mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">聯絡電話</Label>
                    <Input id="phone" placeholder="聯絡電話" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">通話時長</Label>
                    <Input id="duration" placeholder="例：15分鐘" />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>客戶需求</Label>
                    <Button type="button" onClick={addCustomerNeed} variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      新增需求
                    </Button>
                    <div className="space-y-2">
                      {customerNeeds.map((need, index) => (
                        <div key={index} className="flex space-x-2">
                          <Input
                            value={need}
                            onChange={(e) => updateCustomerNeed(index, e.target.value)}
                            placeholder="客戶需求"
                          />
                          <Button type="button" variant="outline" size="sm" onClick={() => removeCustomerNeed(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>我方回應</Label>
                    <Button type="button" onClick={addOurResponse} variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      新增回應
                    </Button>
                    <div className="space-y-2">
                      {ourResponses.map((response, index) => (
                        <div key={index} className="flex space-x-2">
                          <Input
                            value={response}
                            onChange={(e) => updateOurResponse(index, e.target.value)}
                            placeholder="我方回應"
                          />
                          <Button type="button" variant="outline" size="sm" onClick={() => removeOurResponse(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Email紀錄專用欄位 */}
              <TabsContent value="Email紀錄" className="space-y-6 mt-0">
                <div className="space-y-2">
                  <Label htmlFor="email">Email地址</Label>
                  <Input id="email" type="email" placeholder="客戶Email地址" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailSubject">Email主旨</Label>
                  <Input id="emailSubject" placeholder="Email主旨" />
                </div>

                <div className="space-y-2">
                  <Label>Email往來紀錄</Label>
                  <Textarea placeholder="Email內容摘要或重要往來紀錄..." rows={4} />
                </div>
              </TabsContent>

              {/* 後續追蹤 */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="followUp">後續追蹤事項</Label>
                  <Textarea id="followUp" placeholder="請描述後續需要追蹤的事項..." rows={3} />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>追蹤日期</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {followUpDate ? format(followUpDate, "PPP", { locale: zhTW }) : "選擇追蹤日期"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={followUpDate} onSelect={setFollowUpDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="assignee">負責人</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇負責人" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="王小明">王小明</SelectItem>
                        <SelectItem value="李小華">李小華</SelectItem>
                        <SelectItem value="張小美">張小美</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="priority">優先級</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇優先級" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="高">高</SelectItem>
                        <SelectItem value="中">中</SelectItem>
                        <SelectItem value="低">低</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">處理狀態</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇狀態" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="已完成">已完成</SelectItem>
                        <SelectItem value="待追蹤">待追蹤</SelectItem>
                        <SelectItem value="處理中">處理中</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* 附件上傳 */}
              <div className="space-y-2">
                <Label>相關附件</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <Button variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      上傳檔案
                    </Button>
                    <p className="mt-2 text-sm text-gray-500">支援 PDF, DOC, XLS, JPG, PNG 格式</p>
                  </div>
                </div>
                {attachments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{file}</span>
                        <Button variant="ghost" size="sm">
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Tabs>

          <div className="flex justify-end space-x-2 pt-6 border-t">
            <Button variant="outline" asChild>
              <Link href="/contacts">取消</Link>
            </Button>
            <Button type="submit">儲存聯繫紀錄</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
