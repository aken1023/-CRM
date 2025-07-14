"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CompanyLogo } from "@/components/company-logo"
import {
  LayoutDashboard,
  Users,
  FileText,
  MessageSquare,
  DollarSign,
  TrendingUp,
  Calendar,
  Settings,
  Info,
  Hash,
} from "lucide-react"

const navigation = [
  {
    name: "儀表板",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "客戶管理",
    href: "/customers",
    icon: Users,
  },
  {
    name: "案件管理",
    href: "/cases",
    icon: FileText,
  },
  {
    name: "聯繫紀錄",
    href: "/contacts",
    icon: MessageSquare,
  },
  {
    name: "報價合約",
    href: "/quotes",
    icon: FileText,
  },
  {
    name: "收款管理",
    href: "/payments",
    icon: DollarSign,
  },
  {
    name: "分析報表",
    href: "/analytics",
    icon: TrendingUp,
  },
  {
    name: "行事曆",
    href: "/calendar",
    icon: Calendar,
  },
  {
    name: "公司簡介",
    href: "/about",
    icon: Info,
  },
  {
    name: "系統設定",
    href: "/settings",
    icon: Settings,
    subItems: [
      {
        name: "專案代碼管理",
        href: "/settings/project-codes",
        icon: Hash,
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-white border-r">
      <div className="flex h-16 items-center border-b px-6">
        <a
          href="https://www.wauyuan.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition-opacity"
        >
          <CompanyLogo />
        </a>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Button
                key={item.name}
                variant={isActive ? "secondary" : "ghost"}
                className={cn("w-full justify-start", isActive && "bg-blue-50 text-blue-700 hover:bg-blue-50")}
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Link>
              </Button>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}
