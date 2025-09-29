"use client"

import {useRouter, usePathname} from "next/navigation"
import {useLocale, useTranslations} from "next-intl"
import {Button} from "@/components/ui/button"
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"

export function LanguageSwitcher() {
  const t = useTranslations("Language")
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()

  const changeLocale = (nextLocale: string) => {
    // next-intl with localePrefix: 'never' means same path works, just set cookie
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}`
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          {t("label")}: {locale === "zh-TW" ? t("zhTW") : t("en")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => changeLocale("zh-TW")}>{t("zhTW")}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLocale("en")}>{t("en")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

