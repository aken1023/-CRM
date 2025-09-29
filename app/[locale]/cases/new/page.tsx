"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ProjectCodeManager, type ProjectType } from "@/lib/project-code-generator"
import { CalendarIcon, ArrowLeft } from "lucide-react"
import { format } from "date-fns"
import { zhTW } from "date-fns/locale"
import Link from "next/link"

export default function NewCasePage() {
  const [projectCode, setProjectCode] = useState("")
  const [projectType, setProjectType] = useState<ProjectType>("RE")
  const [isGeneratingCode, setIsGeneratingCode] = useState(false)
  const [date, setDate] = useState<Date>()

  const generateProjectCode = async () => {
    setIsGeneratingCode(true)
    try {
      const code = await ProjectCodeManager.reserveProjectCode(projectType, "當前用戶")
      setProjectCode(code)
    } catch (error) {
      console.error("生成專案代碼失敗:", error)
    } finally {
      setIsGeneratingCode(false)
    }
  }

  // 當專案類型改變時自動生成新代碼
  useEffect(() => {
    if (projectType) {
      generateProjectCode()
    }
  }, [projectType])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 處理表單提交
    console.log("表單提交")
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">新增案件</h2>
          <p className="text-muted-foreground">建立新的鑑價案件</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/cases">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回案件列表
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>案件基本資料</CardTitle>
          <CardDescription>請填寫完整的案件資訊</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="projectCode">專案代碼 *</Label>
                <div className="flex space-x-2">
                  <Input
                    id="projectCode"
                    value={projectCode}
                    readOnly
                    className="bg-gray-50 font-mono"
                    placeholder="系統自動生成"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={generateProjectCode}
                    disabled={isGeneratingCode}
                    className="whitespace-nowrap bg-transparent"
                  >
                    {isGeneratingCode ? "生成中..." : "重新生成"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">格式：P + 年份 + 類型代碼 + 流水號（如：P2024RE001）</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseNumber">案件編號 *</Label>
                <Input id="caseNumber" placeholder="請輸入案件編號" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="client">委託單位 *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="選擇委託單位" />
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
                <Label htmlFor="projectType">鑑價類型 *</Label>
                <Select value={projectType} onValueChange={(value) => setProjectType(value as ProjectType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="選擇鑑價類型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RE">不動產鑑價 (RE)</SelectItem>
                    <SelectItem value="PE">動產鑑價 (PE)</SelectItem>
                    <SelectItem value="IP">無形資產 (IP)</SelectItem>
                    <SelectItem value="OT">其他類型 (OT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="purpose">評價目的 *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="選擇評價目的" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="財務報表">財務報表</SelectItem>
                    <SelectItem value="抵押擔保">抵押擔保</SelectItem>
                    <SelectItem value="併購評估">併購評估</SelectItem>
                    <SelectItem value="保險理賠">保險理賠</SelectItem>
                    <SelectItem value="法院訴訟">法院訴訟</SelectItem>
                    <SelectItem value="其他">其他</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">評價標的 *</Label>
              <Input id="subject" placeholder="請輸入評價標的" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">案件描述</Label>
              <Textarea id="description" placeholder="請詳細描述案件內容..." rows={4} />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>評價基準日</Label>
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
                <Label htmlFor="commissionDate">委託日期</Label>
                <Input id="commissionDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryDate">預計交付日期</Label>
                <Input id="deliveryDate" type="date" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="amount">委託金額 (NT$)</Label>
                <Input id="amount" type="number" placeholder="0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignee">負責人員</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="選擇負責人員" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="王小明">王小明</SelectItem>
                    <SelectItem value="李小華">李小華</SelectItem>
                    <SelectItem value="張小美">張小美</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-6 border-t">
              <Button variant="outline" asChild>
                <Link href="/cases">取消</Link>
              </Button>
              <Button type="submit">建立案件</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
