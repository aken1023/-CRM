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
import { useTranslations, useLocale } from 'next-intl'

const getNavigation = (t: any, locale: string) => [
  {
    name: t('navigation.dashboard'),
    key: "dashboard",
    href: `/${locale}`,
    icon: LayoutDashboard,
  },
  {
    name: t('navigation.customerManagement'),
    key: "customers",
    href: `/${locale}/customers`,
    icon: Users,
  },
  {
    name: t('navigation.caseManagement'),
    key: "cases",
    href: `/${locale}/cases`,
    icon: FileText,
  },
  {
    name: t('navigation.contactRecords'),
    key: "contacts",
    href: `/${locale}/contacts`,
    icon: MessageSquare,
  },
  {
    name: t('navigation.quotesContracts'),
    key: "quotes",
    href: `/${locale}/quotes`,
    icon: FileText,
  },
  {
    name: t('navigation.paymentManagement'),
    key: "payments",
    href: `/${locale}/payments`,
    icon: DollarSign,
  },
  {
    name: t('navigation.analyticsReports'),
    key: "analytics",
    href: `/${locale}/analytics`,
    icon: TrendingUp,
  },
  {
    name: t('navigation.calendar'),
    key: "calendar",
    href: `/${locale}/calendar`,
    icon: Calendar,
  },
  {
    name: t('navigation.companyInfo'),
    key: "about",
    href: `/${locale}/about`,
    icon: Info,
  },
  {
    name: t('navigation.systemSettings'),
    key: "settings",
    href: `/${locale}/settings`,
    icon: Settings,
    subItems: [
      {
        name: t('navigation.projectCodeManagement'),
        key: "project-codes",
        href: `/${locale}/settings/project-codes`,
        icon: Hash,
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const navigation = getNavigation(t, locale)

  const toggleExpanded = (itemKey: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemKey) ? prev.filter((key) => key !== itemKey) : [...prev, itemKey],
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
              const isExpanded = expandedItems.includes(item.key)
              const hasSubItems = item.subItems && item.subItems.length > 0

              return (
                <div key={item.key} className="space-y-1">
                  {hasSubItems ? (
                    <button
                      onClick={() => toggleExpanded(item.key)}
                      className={cn("sidebar-nav-item", isActive && "active", "w-full justify-between")}
                    >
                      <div className="flex items-center">
                        <item.icon className="sidebar-nav-icon" />
                        <span>{item.name}</span>
                      </div>
                      {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>
                  ) : (
                    <Link href={item.href} className={cn("sidebar-nav-item", isActive && "active")}>
                      <item.icon className="sidebar-nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  )}

                  {/* Sub Items */}
                  {hasSubItems && isExpanded && (
                    <div className="ml-6 space-y-1">
                      {item.subItems?.map((subItem) => {
                        const isSubActive = pathname === subItem.href
                        return (
                          <Link
                            key={subItem.key}
                            href={subItem.href}
                            className={cn("sidebar-nav-item", "text-xs", isSubActive && "active")}
                          >
                            <subItem.icon className="sidebar-nav-icon h-4 w-4" />
                            <span>{subItem.name}</span>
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
