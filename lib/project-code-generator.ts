/**
 * 專案代碼生成器
 * 格式：P + 年份 + 類型代碼 + 流水號
 * 例如：P2024RE001 (2024年不動產第1案)
 */

export type ProjectType = "RE" | "PE" | "IP" | "OT" // RE:不動產, PE:動產, IP:無形資產, OT:其他

export interface ProjectCodeConfig {
  prefix: string // 前綴，預設為 "P"
  year: number // 年份
  type: ProjectType // 專案類型
  sequence: number // 流水號
}

export class ProjectCodeGenerator {
  private static readonly TYPE_CODES = {
    RE: "RE", // Real Estate - 不動產
    PE: "PE", // Personal Estate - 動產
    IP: "IP", // Intellectual Property - 無形資產
    OT: "OT", // Other - 其他
  }

  private static readonly TYPE_NAMES = {
    RE: "不動產鑑價",
    PE: "動產鑑價",
    IP: "無形資產",
    OT: "其他類型",
  }

  /**
   * 生成專案代碼
   */
  static generate(config: ProjectCodeConfig): string {
    const { prefix, year, type, sequence } = config
    const typeCode = this.TYPE_CODES[type]
    const sequenceStr = sequence.toString().padStart(3, "0")

    return `${prefix}${year}${typeCode}${sequenceStr}`
  }

  /**
   * 解析專案代碼
   */
  static parse(projectCode: string): ProjectCodeConfig | null {
    // 格式：P2024RE001
    const regex = /^([A-Z]+)(\d{4})([A-Z]{2})(\d{3})$/
    const match = projectCode.match(regex)

    if (!match) return null

    const [, prefix, yearStr, typeCode, sequenceStr] = match
    const year = Number.parseInt(yearStr)
    const sequence = Number.parseInt(sequenceStr)
    const type = Object.entries(this.TYPE_CODES).find(([, code]) => code === typeCode)?.[0] as ProjectType

    if (!type) return null

    return { prefix, year, type, sequence }
  }

  /**
   * 獲取下一個可用的專案代碼
   */
  static async getNextProjectCode(type: ProjectType, year?: number): Promise<string> {
    const currentYear = year || new Date().getFullYear()

    // 這裡應該從資料庫查詢最新的序號
    // 暫時使用模擬數據
    const lastSequence = await this.getLastSequenceFromDB(currentYear, type)
    const nextSequence = lastSequence + 1

    return this.generate({
      prefix: "P",
      year: currentYear,
      type,
      sequence: nextSequence,
    })
  }

  /**
   * 從資料庫獲取最後的序號（模擬）
   */
  private static async getLastSequenceFromDB(year: number, type: ProjectType): Promise<number> {
    // 模擬資料庫查詢
    // 實際應用中應該查詢資料庫中該年度該類型的最大序號
    const mockData: Record<string, number> = {
      [`${year}_RE`]: 15, // 2024年不動產已有15案
      [`${year}_PE`]: 8, // 2024年動產已有8案
      [`${year}_IP`]: 3, // 2024年無形資產已有3案
      [`${year}_OT`]: 1, // 2024年其他已有1案
    }

    return mockData[`${year}_${type}`] || 0
  }

  /**
   * 驗證專案代碼格式
   */
  static validate(projectCode: string): boolean {
    return this.parse(projectCode) !== null
  }

  /**
   * 獲取專案類型名稱
   */
  static getTypeName(type: ProjectType): string {
    return this.TYPE_NAMES[type]
  }

  /**
   * 獲取所有專案類型
   */
  static getAllTypes(): Array<{ code: ProjectType; name: string }> {
    return Object.entries(this.TYPE_NAMES).map(([code, name]) => ({
      code: code as ProjectType,
      name,
    }))
  }
}

/**
 * 專案代碼歷史記錄
 */
export interface ProjectCodeHistory {
  id: string
  projectCode: string
  type: ProjectType
  year: number
  sequence: number
  createdAt: Date
  createdBy: string
  caseId?: string
  status: "active" | "cancelled" | "completed"
}

/**
 * 專案代碼管理器
 */
export class ProjectCodeManager {
  /**
   * 預留專案代碼
   */
  static async reserveProjectCode(type: ProjectType, createdBy: string): Promise<string> {
    const projectCode = await ProjectCodeGenerator.getNextProjectCode(type)

    // 記錄到歷史表
    const history: ProjectCodeHistory = {
      id: `PCH_${Date.now()}`,
      projectCode,
      type,
      year: new Date().getFullYear(),
      sequence: ProjectCodeGenerator.parse(projectCode)?.sequence || 0,
      createdAt: new Date(),
      createdBy,
      status: "active",
    }

    // 這裡應該保存到資料庫
    console.log("Reserved project code:", history)

    return projectCode
  }

  /**
   * 取消專案代碼預留
   */
  static async cancelProjectCode(projectCode: string, cancelledBy: string): Promise<boolean> {
    // 更新狀態為已取消
    console.log(`Cancelled project code: ${projectCode} by ${cancelledBy}`)
    return true
  }

  /**
   * 完成專案代碼（綁定到案件）
   */
  static async completeProjectCode(projectCode: string, caseId: string): Promise<boolean> {
    // 更新狀態為已完成，並綁定案件ID
    console.log(`Completed project code: ${projectCode} for case: ${caseId}`)
    return true
  }
}
