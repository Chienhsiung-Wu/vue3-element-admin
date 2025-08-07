/**
 * 数据生成器工具
 * 支持根据配置生成各种类型的模拟数据
 */

// 基础数据类型枚举
export enum DataType {
  STRING = 'string',
  NUMBER = 'number',
  BOOLEAN = 'boolean',
  DATE = 'date',
  EMAIL = 'email',
  PHONE = 'phone',
  NAME = 'name',
  ADDRESS = 'address',
  UUID = 'uuid',
  URL = 'url',
  ENUM = 'enum',
  ARRAY = 'array',
  OBJECT = 'object'
}

// 字段配置接口
export interface FieldConfig {
  type: DataType
  required?: boolean
  // 字符串相关配置
  length?: number
  minLength?: number
  maxLength?: number
  pattern?: string
  prefix?: string
  suffix?: string
  // 数字相关配置
  min?: number
  max?: number
  decimals?: number
  // 日期相关配置
  startDate?: Date | string
  endDate?: Date | string
  // 枚举相关配置
  options?: any[]
  // 数组相关配置
  arrayLength?: number
  minArrayLength?: number
  maxArrayLength?: number
  itemConfig?: FieldConfig
  // 对象相关配置
  properties?: Record<string, FieldConfig>
  // 自定义生成函数
  customGenerator?: () => any
}

// 数据生成配置
export interface DataGeneratorConfig {
  fields: Record<string, FieldConfig>
  globalPrefix?: string
  globalSuffix?: string
}

// 生成的数据项类型
export type GeneratedDataItem = Record<string, any>

/**
 * 数据生成器类
 */
export class DataGenerator {
  private static readonly NAMES = [
    '张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十',
    '陈一', '冯二', '褚三', '卫四', '蒋五', '沈六', '韩七', '杨八'
  ]

  private static readonly ADDRESSES = [
    '北京市朝阳区建国路1号',
    '上海市浦东新区陆家嘴环路2号',
    '广州市天河区珠江新城3号',
    '深圳市南山区科技园4号',
    '杭州市西湖区文三路5号',
    '成都市高新区天府大道6号'
  ]

  private static readonly DOMAINS = [
    'example.com', 'test.com', 'demo.com', 'sample.org'
  ]

  /**
   * 生成随机字符串
   */
  private static generateString(config: FieldConfig): string {
    if (config.customGenerator) {
      return config.customGenerator()
    }

    if (config.pattern) {
      return this.generateByPattern(config.pattern)
    }

    const length = config.length || 
      this.randomBetween(config.minLength || 5, config.maxLength || 10)
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    
    return (config.prefix || '') + result + (config.suffix || '')
  }

  /**
   * 根据模式生成字符串
   */
  private static generateByPattern(pattern: string): string {
    return pattern.replace(/\{(\w+)\}/g, (match, type) => {
      switch (type) {
        case 'n': return Math.floor(Math.random() * 10).toString()
        case 'a': return String.fromCharCode(97 + Math.floor(Math.random() * 26))
        case 'A': return String.fromCharCode(65 + Math.floor(Math.random() * 26))
        default: return match
      }
    })
  }

  /**
   * 生成随机数字
   */
  private static generateNumber(config: FieldConfig): number {
    if (config.customGenerator) {
      return config.customGenerator()
    }

    const min = config.min || 0
    const max = config.max || 100
    const value = Math.random() * (max - min) + min
    
    if (config.decimals !== undefined) {
      return Number(value.toFixed(config.decimals))
    }
    
    return Math.floor(value)
  }

  /**
   * 生成随机布尔值
   */
  private static generateBoolean(): boolean {
    return Math.random() > 0.5
  }

  /**
   * 生成随机日期
   */
  private static generateDate(config: FieldConfig): Date {
    if (config.customGenerator) {
      return config.customGenerator()
    }

    const start = config.startDate ? new Date(config.startDate) : new Date('2020-01-01')
    const end = config.endDate ? new Date(config.endDate) : new Date()
    
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  }

  /**
   * 生成随机邮箱
   */
  private static generateEmail(): string {
    const username = this.generateString({ type: DataType.STRING, length: 8 })
    const domain = this.DOMAINS[Math.floor(Math.random() * this.DOMAINS.length)]
    return `${username}@${domain}`.toLowerCase()
  }

  /**
   * 生成随机手机号
   */
  private static generatePhone(): string {
    const prefixes = ['130', '131', '132', '133', '135', '136', '137', '138', '139', '150', '151', '152', '153', '155', '156', '157', '158', '159', '180', '181', '182', '183', '185', '186', '187', '188', '189']
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = Math.floor(Math.random() * 100000000).toString().padStart(8, '0')
    return prefix + suffix
  }

  /**
   * 生成随机姓名
   */
  private static generateName(): string {
    return this.NAMES[Math.floor(Math.random() * this.NAMES.length)]
  }

  /**
   * 生成随机地址
   */
  private static generateAddress(): string {
    return this.ADDRESSES[Math.floor(Math.random() * this.ADDRESSES.length)]
  }

  /**
   * 生成UUID
   */
  private static generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    })
  }

  /**
   * 生成随机URL
   */
  private static generateURL(): string {
    const protocols = ['http', 'https']
    const protocol = protocols[Math.floor(Math.random() * protocols.length)]
    const domain = this.DOMAINS[Math.floor(Math.random() * this.DOMAINS.length)]
    const path = this.generateString({ type: DataType.STRING, length: 6 })
    return `${protocol}://${domain}/${path}`.toLowerCase()
  }

  /**
   * 从选项中随机选择
   */
  private static generateEnum(config: FieldConfig): any {
    if (!config.options || config.options.length === 0) {
      throw new Error('Enum type requires options array')
    }
    return config.options[Math.floor(Math.random() * config.options.length)]
  }

  /**
   * 生成数组
   */
  private static generateArray(config: FieldConfig): any[] {
    if (!config.itemConfig) {
      throw new Error('Array type requires itemConfig')
    }

    const length = config.arrayLength || 
      this.randomBetween(config.minArrayLength || 1, config.maxArrayLength || 5)
    
    const result = []
    for (let i = 0; i < length; i++) {
      result.push(this.generateFieldValue(config.itemConfig))
    }
    
    return result
  }

  /**
   * 生成对象
   */
  private static generateObject(config: FieldConfig): Record<string, any> {
    if (!config.properties) {
      throw new Error('Object type requires properties')
    }

    const result: Record<string, any> = {}
    
    for (const [key, fieldConfig] of Object.entries(config.properties)) {
      if (fieldConfig.required !== false) {
        result[key] = this.generateFieldValue(fieldConfig)
      }
    }
    
    return result
  }

  /**
   * 生成指定范围内的随机整数
   */
  private static randomBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  /**
   * 根据字段配置生成值
   */
  private static generateFieldValue(config: FieldConfig): any {
    switch (config.type) {
      case DataType.STRING:
        return this.generateString(config)
      case DataType.NUMBER:
        return this.generateNumber(config)
      case DataType.BOOLEAN:
        return this.generateBoolean()
      case DataType.DATE:
        return this.generateDate(config)
      case DataType.EMAIL:
        return this.generateEmail()
      case DataType.PHONE:
        return this.generatePhone()
      case DataType.NAME:
        return this.generateName()
      case DataType.ADDRESS:
        return this.generateAddress()
      case DataType.UUID:
        return this.generateUUID()
      case DataType.URL:
        return this.generateURL()
      case DataType.ENUM:
        return this.generateEnum(config)
      case DataType.ARRAY:
        return this.generateArray(config)
      case DataType.OBJECT:
        return this.generateObject(config)
      default:
        throw new Error(`Unsupported data type: ${config.type}`)
    }
  }

  /**
   * 生成单条数据
   */
  static generateSingleItem(config: DataGeneratorConfig): GeneratedDataItem {
    const item: GeneratedDataItem = {}

    for (const [fieldName, fieldConfig] of Object.entries(config.fields)) {
      if (fieldConfig.required !== false) {
        let value = this.generateFieldValue(fieldConfig)
        
        // 应用全局前缀和后缀（仅对字符串类型）
        if (typeof value === 'string') {
          value = (config.globalPrefix || '') + value + (config.globalSuffix || '')
        }
        
        item[fieldName] = value
      }
    }

    return item
  }

  /**
   * 批量生成数据
   */
  static generateData(count: number, config: DataGeneratorConfig): GeneratedDataItem[] {
    if (count <= 0) {
      throw new Error('Count must be greater than 0')
    }

    const result: GeneratedDataItem[] = []
    
    for (let i = 0; i < count; i++) {
      result.push(this.generateSingleItem(config))
    }

    return result
  }
}

/**
 * 便捷的数据生成函数
 * @param count 生成数据的条数
 * @param config 数据生成配置
 * @returns 生成的数据数组
 */
export function generateData(count: number, config: DataGeneratorConfig): GeneratedDataItem[] {
  return DataGenerator.generateData(count, config)
}

/**
 * 生成单条数据的便捷函数
 * @param config 数据生成配置
 * @returns 生成的单条数据
 */
export function generateSingleData(config: DataGeneratorConfig): GeneratedDataItem {
  return DataGenerator.generateSingleItem(config)
}

// 导出默认实例
export default DataGenerator