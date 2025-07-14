"use client"

import { ProjectCodeManager, type ProjectType } from "@/lib/project-code-generator"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"

type FormData = {
  projectName: string
  caseNumber: string
  clientName: string
  projectType: ProjectType
  startDate: Date | undefined
}

const NewCasePage = () => {
  const [projectCode, setProjectCode] = useState("")
  const [projectType, setProjectType] = useState<ProjectType>("RE")
  const [isGeneratingCode, setIsGeneratingCode] = useState(false)

  const generateProjectCode = async () => {
    setIsGeneratingCode(true)
    try {
      const code = await ProjectCodeManager.reserveProjectCode(projectType, "當前用戶") // 實際應用中應該是當前登入用戶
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

  const form = useForm<FormData>({
    defaultValues: {
      projectName: "",
      caseNumber: "",
      clientName: "",
      projectType: "RE",
      startDate: undefined,
    },
  })

  const onSubmit = (values: FormData) => {
    console.log(values)
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-semibold mb-5">新增案件</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="projectCode">專案代碼 *</Label>
              <div className="flex space-x-2">
                <Input
                  id="projectCode"
                  value={projectCode}
                  readOnly
                  className="bg-gray-50"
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

            <FormField
              control={form.control}
              name="caseNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>案件編號 *</FormLabel>
                  <FormControl>
                    <Input placeholder="請輸入案件編號" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projectName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>專案名稱 *</FormLabel>
                  <FormControl>
                    <Input placeholder="請輸入專案名稱" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>客戶名稱 *</FormLabel>
                  <FormControl>
                    <Input placeholder="請輸入客戶名稱" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projectType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>專案類型 *</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value)
                      setProjectType(value as ProjectType)
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="請選擇專案類型" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="RE">不動產開發 (RE)</SelectItem>
                      <SelectItem value="LA">土地開發 (LA)</SelectItem>
                      <SelectItem value="IN">投資評估 (IN)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>開始日期</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-[240px] pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          {field.value ? format(field.value, "yyyy-MM-dd") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormDescription>請選擇專案開始日期。</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit">送出</Button>
        </form>
      </Form>
    </div>
  )
}

export default NewCasePage
