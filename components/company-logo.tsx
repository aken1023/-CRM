import { Building2 } from "lucide-react"

export function CompanyLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="relative">
        <Building2 className="h-8 w-8 text-blue-600" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold text-gray-900">華源鑑定</span>
        <span className="text-xs text-gray-600">專業價值評估</span>
      </div>
    </div>
  )
}

export function CompanyLogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl mb-4 shadow-lg">
        <span className="text-2xl font-bold text-white">TYG</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">華源鑑定顧問股份有限公司</h1>
      <p className="text-lg text-blue-600 font-medium mb-1">Wau Yuan Property Appraisal Co., Ltd.</p>
      <p className="text-gray-600 italic">"We Provide Fair Value Solutions"</p>
      <p className="text-gray-600">我們提供公平、合理的價值解決方案</p>
    </div>
  )
}
