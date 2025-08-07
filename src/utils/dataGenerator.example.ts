/**
 * 数据生成器使用示例
 * 展示如何使用 DataGenerator 生成各种类型的模拟数据
 */

import { generateData, generateSingleData, DataType, type DataGeneratorConfig } from './dataGenerator'

// 示例1: 生成用户数据
export function generateUserData(count: number = 10) {
  const userConfig: DataGeneratorConfig = {
    fields: {
      id: {
        type: DataType.UUID
      },
      name: {
        type: DataType.NAME
      },
      email: {
        type: DataType.EMAIL
      },
      phone: {
        type: DataType.PHONE
      },
      age: {
        type: DataType.NUMBER,
        min: 18,
        max: 65
      },
      address: {
        type: DataType.ADDRESS
      },
      isActive: {
        type: DataType.BOOLEAN
      },
      createdAt: {
        type: DataType.DATE,
        startDate: '2023-01-01',
        endDate: new Date()
      }
    }
  }

  return generateData(count, userConfig)
}

// 示例2: 生成产品数据
export function generateProductData(count: number = 20) {
  const productConfig: DataGeneratorConfig = {
    fields: {
      id: {
        type: DataType.UUID
      },
      name: {
        type: DataType.STRING,
        prefix: '产品-',
        minLength: 5,
        maxLength: 15
      },
      sku: {
        type: DataType.STRING,
        pattern: 'SKU-{A}{A}{n}{n}{n}{n}' // SKU-AA1234
      },
      price: {
        type: DataType.NUMBER,
        min: 10,
        max: 1000,
        decimals: 2
      },
      category: {
        type: DataType.ENUM,
        options: ['电子产品', '服装', '食品', '图书', '家居']
      },
      tags: {
        type: DataType.ARRAY,
        minArrayLength: 1,
        maxArrayLength: 4,
        itemConfig: {
          type: DataType.ENUM,
          options: ['热销', '新品', '限量', '特价', '推荐']
        }
      },
      inStock: {
        type: DataType.BOOLEAN
      },
      description: {
        type: DataType.STRING,
        minLength: 20,
        maxLength: 100
      }
    }
  }

  return generateData(count, productConfig)
}

// 示例3: 生成订单数据（包含嵌套对象）
export function generateOrderData(count: number = 15) {
  const orderConfig: DataGeneratorConfig = {
    fields: {
      id: {
        type: DataType.UUID
      },
      orderNumber: {
        type: DataType.STRING,
        pattern: 'ORD-{n}{n}{n}{n}{n}{n}{n}{n}' // ORD-12345678
      },
      customer: {
        type: DataType.OBJECT,
        properties: {
          id: { type: DataType.UUID },
          name: { type: DataType.NAME },
          email: { type: DataType.EMAIL }
        }
      },
      items: {
        type: DataType.ARRAY,
        minArrayLength: 1,
        maxArrayLength: 5,
        itemConfig: {
          type: DataType.OBJECT,
          properties: {
            productId: { type: DataType.UUID },
            productName: { type: DataType.STRING, minLength: 5, maxLength: 20 },
            quantity: { type: DataType.NUMBER, min: 1, max: 10 },
            price: { type: DataType.NUMBER, min: 10, max: 500, decimals: 2 }
          }
        }
      },
      status: {
        type: DataType.ENUM,
        options: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
      },
      totalAmount: {
        type: DataType.NUMBER,
        min: 50,
        max: 2000,
        decimals: 2
      },
      createdAt: {
        type: DataType.DATE,
        startDate: '2024-01-01'
      }
    }
  }

  return generateData(count, orderConfig)
}

// 示例4: 使用自定义生成器
export function generateCustomData(count: number = 5) {
  const customConfig: DataGeneratorConfig = {
    fields: {
      id: {
        type: DataType.NUMBER,
        customGenerator: () => {
          // 自定义ID生成逻辑，从10000开始递增
          return 10000 + Math.floor(Math.random() * 90000)
        }
      },
      username: {
        type: DataType.STRING,
        customGenerator: () => {
          // 生成类似 user_123 的用户名
          const randomNum = Math.floor(Math.random() * 999) + 1
          return `user_${randomNum.toString().padStart(3, '0')}`
        }
      },
      website: {
        type: DataType.URL
      },
      metadata: {
        type: DataType.OBJECT,
        properties: {
          version: { type: DataType.STRING, pattern: 'v{n}.{n}.{n}' },
          features: {
            type: DataType.ARRAY,
            arrayLength: 3,
            itemConfig: {
              type: DataType.ENUM,
              options: ['analytics', 'notifications', 'reporting', 'integration']
            }
          }
        }
      }
    },
    globalPrefix: '[TEST]',
    globalSuffix: '[END]'
  }

  return generateData(count, customConfig)
}

// 示例5: 生成简单的测试数据
export function generateSimpleTestData() {
  const config: DataGeneratorConfig = {
    fields: {
      name: { type: DataType.STRING, length: 8 },
      score: { type: DataType.NUMBER, min: 0, max: 100 },
      passed: { type: DataType.BOOLEAN }
    }
  }

  // 生成单条数据
  const singleItem = generateSingleData(config)
  console.log('单条数据示例:', singleItem)

  // 生成多条数据
  const multipleItems = generateData(5, config)
  console.log('多条数据示例:', multipleItems)

  return { singleItem, multipleItems }
}

// 示例6: 生成API响应格式的数据
export function generateApiResponseData(count: number = 10) {
  const config: DataGeneratorConfig = {
    fields: {
      code: {
        type: DataType.NUMBER,
        customGenerator: () => Math.random() > 0.9 ? 500 : 200 // 90% 成功率
      },
      message: {
        type: DataType.ENUM,
        options: ['Success', 'Created', 'Bad Request', 'Not Found', 'Internal Server Error']
      },
      data: {
        type: DataType.OBJECT,
        properties: {
          total: { type: DataType.NUMBER, min: 0, max: 1000 },
          page: { type: DataType.NUMBER, min: 1, max: 10 },
          pageSize: { type: DataType.NUMBER, min: 10, max: 100 },
          items: {
            type: DataType.ARRAY,
            minArrayLength: 0,
            maxArrayLength: 10,
            itemConfig: {
              type: DataType.OBJECT,
              properties: {
                id: { type: DataType.UUID },
                title: { type: DataType.STRING, minLength: 10, maxLength: 30 }
              }
            }
          }
        }
      },
      timestamp: {
        type: DataType.DATE
      }
    }
  }

  return generateData(count, config)
}

// 导出所有示例函数
export const examples = {
  generateUserData,
  generateProductData,
  generateOrderData,
  generateCustomData,
  generateSimpleTestData,
  generateApiResponseData
}

// 运行示例的函数
export function runExamples() {
  console.log('=== 数据生成器示例 ===\n')

  console.log('1. 用户数据示例:')
  console.log(JSON.stringify(generateUserData(2), null, 2))

  console.log('\n2. 产品数据示例:')
  console.log(JSON.stringify(generateProductData(2), null, 2))

  console.log('\n3. 订单数据示例:')
  console.log(JSON.stringify(generateOrderData(1), null, 2))

  console.log('\n4. 自定义数据示例:')
  console.log(JSON.stringify(generateCustomData(2), null, 2))

  console.log('\n5. 简单测试数据:')
  generateSimpleTestData()

  console.log('\n6. API响应数据示例:')
  console.log(JSON.stringify(generateApiResponseData(1), null, 2))
}

// 如果直接运行此文件，执行示例
if (import.meta.url === `file://${process.argv[1]}`) {
  runExamples()
}