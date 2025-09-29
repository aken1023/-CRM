"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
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
  ChevronDown,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import {useTranslations} from "next-intl"

const navigation = [
  {
    name: "Sidebar.dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Sidebar.customers",
    href: "/customers",
    icon: Users,
  },
  {
    name: "Sidebar.cases",
    href: "/cases",
    icon: FileText,
  },
  {
    name: "Sidebar.contacts",
    href: "/contacts",
    icon: MessageSquare,
  },
  {
    name: "Sidebar.quotes",
    href: "/quotes",
    icon: FileText,
  },
  {
    name: "Sidebar.payments",
    href: "/payments",
    icon: DollarSign,
  },
  {
    name: "Sidebar.analytics",
    href: "/analytics",
    icon: TrendingUp,
  },
  {
    name: "Sidebar.calendar",
    href: "/calendar",
    icon: Calendar,
  },
  {
    name: "Sidebar.about",
    href: "/about",
    icon: Info,
  },
  {
    name: "Sidebar.settings",
    href: "/settings",
    icon: Settings,
    subItems: [
      {
        name: "Sidebar.projectCodes",
        href: "/settings/project-codes",
        icon: Hash,
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const t = useTranslations()

  const toggleExpanded = (itemName: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemName) ? prev.filter((name) => name !== itemName) : [...prev, itemName],
    )
  }

  return (
    <div className="sidebar">
      <div className="sidebar-content">
        {/* Logo Header */}
        <div className="sidebar-header">
          <a
            href="https://www.wauyuan.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity duration-200"
          >
            <CompanyLogo />
          </a>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <nav className="sidebar-nav">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href || (item.subItems && item.subItems.some((subItem) => pathname === subItem.href))
              const isExpanded = expandedItems.includes(item.name)
              const hasSubItems = item.subItems && item.subItems.length > 0

              return (
                <div key={item.name} className="space-y-1">
                  {hasSubItems ? (
                    <button
                      onClick={() => toggleExpanded(item.name)}
                      className={cn("sidebar-nav-item", isActive && "active", "w-full justify-between")}
                    >
                      <div className="flex items-center">
                        <item.icon className="sidebar-nav-icon" />
                        <span>{t(item.name)}</span>
                      </div>
                      {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>
                  ) : (
                    <Link href={item.href} className={cn("sidebar-nav-item", isActive && "active")}>
                      <item.icon className="sidebar-nav-icon" />
                      <span>{t(item.name)}</span>
                    </Link>
                  )}

                  {/* Sub Items */}
                  {hasSubItems && isExpanded && (
                    <div className="ml-6 space-y-1">
                      {item.subItems?.map((subItem) => {
                        const isSubActive = pathname === subItem.href
                        return (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className={cn("sidebar-nav-item", "text-xs", isSubActive && "active")}
                          >
                            <subItem.icon className="sidebar-nav-icon h-4 w-4" />
                            <span>{t(subItem.name)}</span>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </ScrollArea>
      </div>
    </div>
  )
}
