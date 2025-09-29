"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, Plus, X, Upload, FileText } from "lucide-react"
import { format } from "date-fns"
import { zhTW } from "date-fns/locale"
import Link from "next/link"

export default function NewQuotePage() {
  const [quoteDate, setQuoteDate] = useState<Date>(new Date())
  const [validUntil, setValidUntil] = useState<Date>()
  const [deliveryDate, setDeliveryDate] = useState<Date>()
  const [items, setItems] = useState([{ description: "", quantity: 1, unitPrice: 0, amount: 0 }])
  const [specialTerms, setSpecialTerms] = useState<string[]>([])
  const [attachments, setAttachments] = useState<string[]>([])

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, unitPrice: 0, amount: 0 }])
  }

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index))
    }
  }

  const updateItem = (index: number, field: string, value: string | number) => {
    const updated = [...items]
    updated[index] = { ...updated[index], [field]: value }

    // 自動計算金額
    if (field === "quantity" || field === "unitPrice") {
      updated[index].amount = updated[index].quantity * updated[index].unitPrice
    }

    setItems(updated)
  }

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0)

  const toggleSpecialTerm = (term: string) => {
    if (specialTerms.includes(term)) {
      setSpecialTerms(specialTerms.filter((t) => t !== term))
    } else {
      setSpecialTerms([...specialTerms, term])
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">新增報價單</h2>
          <p className="text-muted-foreground">建立新的報價單</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/quotes">返回報價列表</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>報價單資訊</CardTitle>
          <CardDescription>請填寫完整的報價單資訊</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">基本資訊</TabsTrigger>
              <TabsTrigger value="items">報價項目</TabsTrigger>
              <TabsTrigger value="terms">合約條件</TabsTrigger>
              <TabsTrigger value="attachments">附件上傳</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="client">客戶名稱 *</Label>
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
                  <Input id="contact" placeholder="客戶聯絡人" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quoteNumber">報價單編號</Label>
                  <Input id="quoteNumber" placeholder="系統自動產生" readOnly />
                </div>

                <div className="space-y-2">
                  <Label>報價日期 *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(quoteDate, "PPP", { locale: zhTW })}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={quoteDate}
                        onSelect={(date) => date && setQuoteDate(date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>有效期限 *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {validUntil ? format(validUntil, "PPP", { locale: zhTW }) : "選擇有效期限"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={validUntil} onSelect={setValidUntil} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>預計交付日期</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {deliveryDate ? format(deliveryDate, "PPP", { locale: zhTW }) : "選擇交付日期"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={deliveryDate} onSelect={setDeliveryDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">評價標的 *</Label>
                <Input id="subject" placeholder="請輸入評價標的" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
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

                <div className="space-y-2">
                  <Label htmlFor="baseDate">評價基準日</Label>
                  <Input id="baseDate" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseSource">案件來源</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="選擇案件來源" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="原有客戶">原有客戶</SelectItem>
                    <SelectItem value="轉介紹">轉介紹</SelectItem>
                    <SelectItem value="官網詢問">官網詢問</SelectItem>
                    <SelectItem value="電話開發">電話開發</SelectItem>
                    <SelectItem value="展覽活動">展覽活動</SelectItem>
                    <SelectItem value="其他">其他</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="items" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">報價項目</h3>
                  <p className="text-sm text-muted-foreground">請詳細列出各項服務內容與費用</p>
                </div>
                <Button type="button" onClick={addItem} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  新增項目
                </Button>
              </div>

              <div className="space-y-4">
                {items.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">項目 {index + 1}</h4>
                      {items.length > 1 && (
                        <Button type="button" onClick={() => removeItem(index)} variant="ghost" size="sm">
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>服務內容描述 *</Label>
                      <Textarea
                        value={item.description}
                        onChange={(e) => updateItem(index, "description", e.target.value)}
                        placeholder="請詳細描述服務內容..."
                        rows={3}
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-4">
                      <div className="space-y-2">
                        <Label>數量</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(index, "quantity", Number.parseInt(e.target.value) || 0)}
                          min="1"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>單價 (NT$)</Label>
                        <Input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(index, "unitPrice", Number.parseInt(e.target.value) || 0)}
                          min="0"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>小計 (NT$)</Label>
                        <Input type="number" value={item.amount} readOnly className="bg-gray-50" />
                      </div>

                      <div className="space-y-2">
                        <Label>單位</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="選擇單位" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="式">式</SelectItem>
                            <SelectItem value="件">件</SelectItem>
                            <SelectItem value="項">項</SelectItem>
                            <SelectItem value="筆">筆</SelectItem>
                            <SelectItem value="次">次</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>報價總金額：</span>
                  <span className="text-blue-600">NT$ {totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="terms" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">付款方式 *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇付款方式" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="一次付清">一次付清</SelectItem>
                        <SelectItem value="分2期付款">分2期付款</SelectItem>
                        <SelectItem value="分3期付款">分3期付款</SelectItem>
                        <SelectItem value="月結30天">月結30天</SelectItem>
                        <SelectItem value="月結60天">月結60天</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deliveryTerm">交付條件</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇交付條件" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30個工作天">30個工作天</SelectItem>
                        <SelectItem value="45個工作天">45個工作天</SelectItem>
                        <SelectItem value="60個工作天">60個工作天</SelectItem>
                        <SelectItem value="依約定時程">依約定時程</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="warranty">保固期限</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇保固期限" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="無保固">無保固</SelectItem>
                        <SelectItem value="3個月">3個月</SelectItem>
                        <SelectItem value="6個月">6個月</SelectItem>
                        <SelectItem value="1年">1年</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>特殊合約條件</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={specialTerms.includes("緩付條款")}
                          onCheckedChange={() => toggleSpecialTerm("緩付條款")}
                        />
                        <Label className="text-sm">緩付條款 (可延後付款)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={specialTerms.includes("分期付款")}
                          onCheckedChange={() => toggleSpecialTerm("分期付款")}
                        />
                        <Label className="text-sm">分期付款</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={specialTerms.includes("用途變更")}
                          onCheckedChange={() => toggleSpecialTerm("用途變更")}
                        />
                        <Label className="text-sm">允許用途變更</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={specialTerms.includes("價格調整")}
                          onCheckedChange={() => toggleSpecialTerm("價格調整")}
                        />
                        <Label className="text-sm">價格調整條款</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={specialTerms.includes("提前交付")}
                          onCheckedChange={() => toggleSpecialTerm("提前交付")}
                        />
                        <Label className="text-sm">提前交付獎勵</Label>
                      </div>
                    </div>
                  </div>

                  {specialTerms.length > 0 && (
                    <div className="space-y-2">
                      <Label>已選擇的特殊條件</Label>
                      <div className="flex flex-wrap gap-2">
                        {specialTerms.map((term) => (
                          <Badge key={term} variant="secondary">
                            {term}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalTerms">其他條款說明</Label>
                <Textarea id="additionalTerms" placeholder="請輸入其他重要條款或說明..." rows={4} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">備註</Label>
                <Textarea id="notes" placeholder="其他需要說明的事項..." rows={3} />
              </div>
            </TabsContent>

            <TabsContent value="attachments" className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">相關附件</h3>
                  <p className="text-sm text-muted-foreground">上傳相關文件，如需求說明、參考資料等</p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <div>
                    <Button variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      選擇檔案上傳
                    </Button>
                    <p className="mt-2 text-sm text-gray-500">支援 PDF, DOC, DOCX, XLS, XLSX, JPG, PNG 格式</p>
                    <p className="text-xs text-gray-400">單檔最大 10MB</p>
                  </div>
                </div>

                {attachments.length > 0 && (
                  <div className="space-y-2">
                    <Label>已上傳檔案</Label>
                    <div className="space-y-2">
                      {attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <span className="text-sm">{file}</span>
                          </div>
                          <Button variant="ghost" size="sm">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="attachmentNotes">附件說明</Label>
                  <Textarea id="attachmentNotes" placeholder="請說明附件內容或用途..." rows={3} />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end space-x-2 pt-6 border-t">
            <Button variant="outline" asChild>
              <Link href="/quotes">取消</Link>
            </Button>
            <Button variant="outline" type="submit">
              儲存草稿
            </Button>
            <Button type="submit">建立報價單</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
