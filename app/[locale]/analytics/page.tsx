"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Users, FileText, DollarSign } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">分析報表</h2>
          <p className="text-muted-foreground">業務績效與客戶價值分析</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2024">
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">匯出報表</Button>
        </div>
      </div>

      <Tabs defaultValue="customer" className="space-y-4">
        <TabsList>
          <TabsTrigger value="customer">客戶價值分析</TabsTrigger>
          <TabsTrigger value="performance">案件績效統計</TabsTrigger>
          <TabsTrigger value="sales">業務人員績效</TabsTrigger>
          <TabsTrigger value="regional">地區產業分析</TabsTrigger>
        </TabsList>

        <TabsContent value="customer" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">A級客戶數量</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">佔總客戶 15%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均單案金額</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">NT$850,000</div>
                <p className="text-xs text-muted-foreground">+12% 較去年</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">重複委託率</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">客戶滿意度高</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">轉介紹比例</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">25%</div>
                <p className="text-xs text-muted-foreground">新客戶來源</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>客戶層級分布</CardTitle>
                <CardDescription>依照年度委託金額分級</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge>A級客戶</Badge>
                    <span className="text-sm">年度金額 &gt; 200萬</span>
                  </div>
                  <span className="text-sm font-medium">45 家 (15%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">B級客戶</Badge>
                    <span className="text-sm">年度金額 50-200萬</span>
                  </div>
                  <span className="text-sm font-medium">128 家 (42%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">C級客戶</Badge>
                    <span className="text-sm">年度金額 &lt; 50萬</span>
                  </div>
                  <span className="text-sm font-medium">132 家 (43%)</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>客戶來源分析</CardTitle>
                <CardDescription>新客戶獲取管道</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">既有關係</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-blue-200 rounded">
                      <div className="w-3/5 h-2 bg-blue-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">60%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">轉介紹</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-green-200 rounded">
                      <div className="w-1/4 h-2 bg-green-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">官網詢問</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-yellow-200 rounded">
                      <div className="w-1/8 h-2 bg-yellow-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">12%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">其他</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div className="w-1/16 h-2 bg-gray-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均完成天數</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28 天</div>
                <p className="text-xs text-muted-foreground">較目標快 2 天</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">延遲案件比例</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8%</div>
                <p className="text-xs text-muted-foreground">較上季改善 3%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">本月完成案件</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24 件</div>
                <p className="text-xs text-muted-foreground">目標達成 96%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">客戶滿意度</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.6/5.0</div>
                <p className="text-xs text-muted-foreground">基於 156 份回饋</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>鑑價類型分布</CardTitle>
                <CardDescription>各類型案件比重</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">不動產鑑價</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-blue-200 rounded">
                      <div className="w-9/20 h-2 bg-blue-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">動產鑑價</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-green-200 rounded">
                      <div className="w-6/20 h-2 bg-green-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">30%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">無形資產</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-purple-200 rounded">
                      <div className="w-5/20 h-2 bg-purple-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>案件完成時效分析</CardTitle>
                <CardDescription>依照完成天數分布</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">≤ 20 天</span>
                  <div className="flex items-center space-x-2">
                    <Badge>優秀</Badge>
                    <span className="text-sm font-medium">35%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">21-30 天</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">良好</Badge>
                    <span className="text-sm font-medium">42%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">31-40 天</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">普通</Badge>
                    <span className="text-sm font-medium">15%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">&gt; 40 天</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="destructive">需改善</Badge>
                    <span className="text-sm font-medium">8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>業務人員績效排行</CardTitle>
              <CardDescription>本年度業績統計</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Badge>1</Badge>
                    <div>
                      <p className="font-medium">王小明</p>
                      <p className="text-sm text-muted-foreground">資深業務經理</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">NT$8,500,000</p>
                    <p className="text-sm text-muted-foreground">45 件案件</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">轉換率</p>
                    <p className="font-medium text-green-600">85%</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Badge variant="secondary">2</Badge>
                    <div>
                      <p className="font-medium">李小華</p>
                      <p className="text-sm text-muted-foreground">業務經理</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">NT$7,200,000</p>
                    <p className="text-sm text-muted-foreground">38 件案件</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">轉換率</p>
                    <p className="font-medium text-green-600">78%</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline">3</Badge>
                    <div>
                      <p className="font-medium">張小美</p>
                      <p className="text-sm text-muted-foreground">業務專員</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">NT$6,800,000</p>
                    <p className="text-sm text-muted-foreground">42 件案件</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">轉換率</p>
                    <p className="font-medium text-yellow-600">72%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regional" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>地區分布</CardTitle>
                <CardDescription>案件地理分布統計</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">台北市</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-blue-200 rounded">
                      <div className="w-7/20 h-2 bg-blue-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">35%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">新竹縣市</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-green-200 rounded">
                      <div className="w-5/20 h-2 bg-green-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">台中市</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-yellow-200 rounded">
                      <div className="w-3/20 h-2 bg-yellow-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">15%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">高雄市</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-purple-200 rounded">
                      <div className="w-2/20 h-2 bg-purple-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">10%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">其他縣市</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-200 rounded">
                      <div className="w-3/20 h-2 bg-gray-600 rounded"></div>
                    </div>
                    <span className="text-sm font-medium">15%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>產業類型分析</CardTitle>
                <CardDescription>客戶產業分布</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">半導體製造業</span>
                  <div className="flex items-center space-x-2">
                    <Badge>28%</Badge>
                    <span className="text-sm text-muted-foreground">85 家</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">電子製造業</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">22%</Badge>
                    <span className="text-sm text-muted-foreground">67 家</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">生技醫療業</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">18%</Badge>
                    <span className="text-sm text-muted-foreground">55 家</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">金融服務業</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">15%</Badge>
                    <span className="text-sm text-muted-foreground">46 家</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">其他產業</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">17%</Badge>
                    <span className="text-sm text-muted-foreground">52 家</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
