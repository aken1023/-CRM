"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CompanyLogoFull } from "@/components/company-logo"
import {
  Building2,
  Users,
  Award,
  Target,
  CheckCircle,
  TrendingUp,
  Shield,
  Globe,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"

import {useTranslations} from "next-intl"

export default function AboutPage() {
  const t = useTranslations("Sidebar")
  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
      {/* 公司標題區塊 */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 md:p-8">
        <CompanyLogoFull />
      </div>

      {/* 公司簡介 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-blue-600" />
            <span>{t("about")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-800">關於華源鑑定</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                華源鑑定顧問股份有限公司成立於2010年，是台灣領先的專業鑑價服務機構。
                我們致力於提供公平、合理、專業的價值評估解決方案，服務範圍涵蓋不動產、
                動產、無形資產等各類資產鑑價業務。
              </p>
              <p className="text-gray-700 leading-relaxed">
                十多年來，我們秉持誠信專業的服務理念，累積了豐富的實務經驗，
                獲得客戶的高度信賴與肯定。我們的專業團隊具備完整的證照資格，
                並持續精進專業知識，確保提供最優質的鑑價服務。
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">核心價值</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>專業誠信，客觀公正</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>持續創新，追求卓越</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>客戶至上，服務第一</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>團隊合作，共創價值</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 服務項目 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-6 w-6 text-blue-600" />
            <span>專業服務項目</span>
          </CardTitle>
          <CardDescription>提供全方位的資產價值評估服務</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 mb-3">
                <Building2 className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold">不動產鑑價</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 土地價值評估</li>
                <li>• 建物價值評估</li>
                <li>• 商業不動產評估</li>
                <li>• 工業不動產評估</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <h3 className="font-semibold">動產鑑價</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 機器設備評估</li>
                <li>• 生產線價值評估</li>
                <li>• 車輛船舶評估</li>
                <li>• 精密儀器評估</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 mb-3">
                <Shield className="h-5 w-5 text-purple-600" />
                <h3 className="font-semibold">無形資產評估</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 專利技術評估</li>
                <li>• 商標品牌評估</li>
                <li>• 著作權評估</li>
                <li>• 營業秘密評估</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 專業團隊 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-6 w-6 text-blue-600" />
            <span>專業團隊</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-800">團隊組成</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                我們擁有一支經驗豐富、專業素養高的鑑價團隊，成員包括：
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Badge variant="default">不動產估價師</Badge>
                  <span className="text-sm text-gray-600">具備國家考試合格證照</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">機器設備估價師</Badge>
                  <span className="text-sm text-gray-600">專精動產價值評估</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="outline">無形資產評價師</Badge>
                  <span className="text-sm text-gray-600">智慧財產權評估專家</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary">財務分析師</Badge>
                  <span className="text-sm text-gray-600">企業價值評估專業</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">專業資格認證</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span>中華民國不動產估價師公會會員</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span>台灣機器設備估價師公會會員</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span>國際評價準則委員會(IVSC)認證</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span>ISO 9001品質管理系統認證</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 服務優勢 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-blue-600" />
            <span>服務優勢</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">專業可靠</h3>
              <p className="text-sm text-gray-600">具備完整證照資格，遵循國際評價準則</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">品質保證</h3>
              <p className="text-sm text-gray-600">嚴格的品質控制流程，確保報告準確性</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">服務範圍廣</h3>
              <p className="text-sm text-gray-600">涵蓋各類資產評估，滿足不同需求</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">客戶至上</h3>
              <p className="text-sm text-gray-600">提供客製化服務，滿足客戶特殊需求</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 聯絡資訊 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Phone className="h-6 w-6 text-blue-600" />
            <span>聯絡我們</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">公司地址</h4>
                  <p className="text-gray-600">台北市中正區重慶南路一段122號8樓</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-gray-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">聯絡電話</h4>
                  <p className="text-gray-600">(02) 2388-1234</p>
                  <p className="text-gray-600">傳真：(02) 2388-5678</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-gray-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">電子郵件</h4>
                  <p className="text-gray-600">info@wauyuan.com.tw</p>
                  <p className="text-gray-600">service@wauyuan.com.tw</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-3">營業時間</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>週一至週五</span>
                  <span>09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>週六</span>
                  <span>09:00 - 12:00</span>
                </div>
                <div className="flex justify-between">
                  <span>週日及國定假日</span>
                  <span>休息</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-blue-200">
                <p className="text-xs text-blue-600">* 如有緊急需求，請事先來電預約</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
