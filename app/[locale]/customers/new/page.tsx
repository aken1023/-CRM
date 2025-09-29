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
import { User, Plus, X } from "lucide-react"
import Link from "next/link"

export default function NewCustomerPage() {
  const [contacts, setContacts] = useState([{ name: "", title: "", phone: "", email: "", isPrimary: true }])
  const [addresses, setAddresses] = useState([{ type: "公司地址", address: "", isPrimary: true }])

  const addContact = () => {
    setContacts([...contacts, { name: "", title: "", phone: "", email: "", isPrimary: false }])
  }

  const removeContact = (index: number) => {
    if (contacts.length > 1) {
      setContacts(contacts.filter((_, i) => i !== index))
    }
  }

  const updateContact = (index: number, field: string, value: string | boolean) => {
    const updated = [...contacts]
    updated[index] = { ...updated[index], [field]: value }
    setContacts(updated)
  }

  const addAddress = () => {
    setAddresses([...addresses, { type: "其他地址", address: "", isPrimary: false }])
  }

  const removeAddress = (index: number) => {
    if (addresses.length > 1) {
      setAddresses(addresses.filter((_, i) => i !== index))
    }
  }

  const updateAddress = (index: number, field: string, value: string | boolean) => {
    const updated = [...addresses]
    updated[index] = { ...updated[index], [field]: value }
    setAddresses(updated)
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">新增客戶</h2>
          <p className="text-muted-foreground">建立新的客戶檔案</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/customers">返回客戶列表</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>客戶基本資料</CardTitle>
          <CardDescription>請填寫完整的客戶資訊</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">基本資料</TabsTrigger>
              <TabsTrigger value="contacts">聯絡人</TabsTrigger>
              <TabsTrigger value="classification">分類屬性</TabsTrigger>
              <TabsTrigger value="additional">其他資訊</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="companyName">公司名稱 *</Label>
                  <Input id="companyName" placeholder="請輸入公司全名" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">客戶類別 *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="選擇客戶類別" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="企業">企業</SelectItem>
                      <SelectItem value="私人">私人</SelectItem>
                      <SelectItem value="政府機關">政府機關</SelectItem>
                      <SelectItem value="非營利組織">非營利組織</SelectItem>
                      <SelectItem value="學術機構">學術機構</SelectItem>
                      <SelectItem value="其他">其他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxId">統一編號/身分證字號 *</Label>
                  <Input id="taxId" placeholder="企業請填統編，個人請填身分證字號" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="englishName">英文名稱</Label>
                  <Input id="englishName" placeholder="Company English Name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shortName">簡稱</Label>
                  <Input id="shortName" placeholder="公司簡稱" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>聯絡地址</Label>
                  <Button type="button" onClick={addAddress} variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    新增地址
                  </Button>
                </div>

                {addresses.map((address, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Select value={address.type} onValueChange={(value) => updateAddress(index, "type", value)}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="公司地址">公司地址</SelectItem>
                            <SelectItem value="營業地址">營業地址</SelectItem>
                            <SelectItem value="通訊地址">通訊地址</SelectItem>
                            <SelectItem value="其他地址">其他地址</SelectItem>
                          </SelectContent>
                        </Select>
                        {address.isPrimary && <Badge>主要</Badge>}
                      </div>
                      {addresses.length > 1 && (
                        <Button type="button" onClick={() => removeAddress(index)} variant="ghost" size="sm">
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <Textarea
                      value={address.address}
                      onChange={(e) => updateAddress(index, "address", e.target.value)}
                      placeholder="請輸入完整地址"
                      rows={2}
                    />
                  </div>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="website">公司網站</Label>
                  <Input id="website" placeholder="https://www.company.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="establishedDate">成立日期</Label>
                  <Input id="establishedDate" type="date" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contacts" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">聯絡人資訊</h3>
                  <p className="text-sm text-muted-foreground">至少需要一位主要聯絡人</p>
                </div>
                <Button type="button" onClick={addContact} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  新增聯絡人
                </Button>
              </div>

              {contacts.map((contact, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span className="font-medium">聯絡人 {index + 1}</span>
                      {contact.isPrimary && <Badge>主要聯絡人</Badge>}
                    </div>
                    {contacts.length > 1 && (
                      <Button type="button" onClick={() => removeContact(index)} variant="ghost" size="sm">
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>姓名 *</Label>
                      <Input
                        value={contact.name}
                        onChange={(e) => updateContact(index, "name", e.target.value)}
                        placeholder="聯絡人姓名"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>職稱</Label>
                      <Input
                        value={contact.title}
                        onChange={(e) => updateContact(index, "title", e.target.value)}
                        placeholder="職稱"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>電話</Label>
                      <Input
                        value={contact.phone}
                        onChange={(e) => updateContact(index, "phone", e.target.value)}
                        placeholder="聯絡電話"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        value={contact.email}
                        onChange={(e) => updateContact(index, "email", e.target.value)}
                        placeholder="電子郵件"
                        type="email"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={contact.isPrimary}
                      onChange={(e) => updateContact(index, "isPrimary", e.target.checked)}
                      className="rounded"
                    />
                    <Label className="text-sm">設為主要聯絡人</Label>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="classification" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="industry">產業類別 *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇產業類別" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="半導體製造業">半導體製造業</SelectItem>
                        <SelectItem value="IC設計業">IC設計業</SelectItem>
                        <SelectItem value="電子製造業">電子製造業</SelectItem>
                        <SelectItem value="生技醫療業">生技醫療業</SelectItem>
                        <SelectItem value="金融服務業">金融服務業</SelectItem>
                        <SelectItem value="傳統製造業">傳統製造業</SelectItem>
                        <SelectItem value="服務業">服務業</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerLevel">客戶層級 *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇客戶層級" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A">A級客戶 (年度金額 &gt; 200萬)</SelectItem>
                        <SelectItem value="B">B級客戶 (年度金額 50-200萬)</SelectItem>
                        <SelectItem value="C">C級客戶 (年度金額 &lt; 50萬)</SelectItem>
                        <SelectItem value="重點客戶">重點客戶</SelectItem>
                        <SelectItem value="潛在客戶">潛在客戶</SelectItem>
                        <SelectItem value="個人客戶">個人客戶</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerSource">客戶來源 *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇客戶來源" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="既有關係">既有關係</SelectItem>
                        <SelectItem value="轉介紹">轉介紹</SelectItem>
                        <SelectItem value="官網詢問">官網詢問</SelectItem>
                        <SelectItem value="展覽活動">展覽活動</SelectItem>
                        <SelectItem value="電話開發">電話開發</SelectItem>
                        <SelectItem value="廣告行銷">廣告行銷</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companySize">公司規模</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇公司規模" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="大型企業">大型企業 (員工 &gt; 500人)</SelectItem>
                        <SelectItem value="中型企業">中型企業 (員工 100-500人)</SelectItem>
                        <SelectItem value="小型企業">小型企業 (員工 &lt; 100人)</SelectItem>
                        <SelectItem value="微型企業">微型企業 (員工 &lt; 10人)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">所在地區</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇地區" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="台北市">台北市</SelectItem>
                        <SelectItem value="新北市">新北市</SelectItem>
                        <SelectItem value="桃園市">桃園市</SelectItem>
                        <SelectItem value="新竹縣市">新竹縣市</SelectItem>
                        <SelectItem value="台中市">台中市</SelectItem>
                        <SelectItem value="台南市">台南市</SelectItem>
                        <SelectItem value="高雄市">高雄市</SelectItem>
                        <SelectItem value="其他縣市">其他縣市</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="referrer">轉介紹人</Label>
                    <Input id="referrer" placeholder="如果是轉介紹，請填寫轉介紹人" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>特殊標籤</Label>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    上市公司
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    外商企業
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    政府機關
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    學術機構
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    非營利組織
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
                    集團企業
                  </Badge>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="additional" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="capital">資本額</Label>
                  <Input id="capital" placeholder="公司資本額 (萬元)" type="number" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employees">員工人數</Label>
                  <Input id="employees" placeholder="員工人數" type="number" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="revenue">年營業額</Label>
                  <Input id="revenue" placeholder="年營業額 (萬元)" type="number" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignee">負責業務</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="選擇負責業務" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="王小明">王小明</SelectItem>
                      <SelectItem value="李小華">李小華</SelectItem>
                      <SelectItem value="張小美">張小美</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessScope">營業項目</Label>
                <Textarea id="businessScope" placeholder="請描述公司主要營業項目..." rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">備註</Label>
                <Textarea id="notes" placeholder="其他重要資訊或備註..." rows={4} />
              </div>

              <div className="space-y-4">
                <Label>合作歷史</Label>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstContact">首次接觸日期</Label>
                    <Input id="firstContact" type="date" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="firstCase">首次委託日期</Label>
                    <Input id="firstCase" type="date" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalCases">累計案件數</Label>
                    <Input id="totalCases" placeholder="0" type="number" readOnly />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalAmount">累計委託金額</Label>
                    <Input id="totalAmount" placeholder="0" type="number" readOnly />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>信用狀況</Label>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="creditRating">信用評等</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇信用評等" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="優良">優良</SelectItem>
                        <SelectItem value="良好">良好</SelectItem>
                        <SelectItem value="普通">普通</SelectItem>
                        <SelectItem value="注意">注意</SelectItem>
                        <SelectItem value="不良">不良</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentTerm">付款條件</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="選擇付款條件" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="現金">現金</SelectItem>
                        <SelectItem value="月結30天">月結30天</SelectItem>
                        <SelectItem value="月結60天">月結60天</SelectItem>
                        <SelectItem value="分期付款">分期付款</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="creditLimit">信用額度</Label>
                    <Input id="creditLimit" placeholder="信用額度 (萬元)" type="number" />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end space-x-2 pt-6 border-t">
            <Button variant="outline" asChild>
              <Link href="/customers">取消</Link>
            </Button>
            <Button type="submit">建立客戶</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
