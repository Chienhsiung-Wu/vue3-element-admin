# 数据生成器 (DataGenerator)

一个功能强大的TypeScript数据生成工具，支持根据配置生成各种类型的模拟数据。

## 功能特点

- ✅ 支持多种数据类型：字符串、数字、布尔值、日期、邮箱、手机号等
- ✅ 支持复杂数据结构：数组、嵌套对象
- ✅ 支持自定义生成逻辑
- ✅ 支持数据验证和约束
- ✅ 完整的TypeScript类型支持
- ✅ 灵活的配置选项

## 基本用法

```typescript
import { generateData, DataType, type DataGeneratorConfig } from './dataGenerator'

// 定义数据结构配置
const config: DataGeneratorConfig = {
  fields: {
    id: { type: DataType.UUID },
    name: { type: DataType.NAME },
    email: { type: DataType.EMAIL },
    age: { type: DataType.NUMBER, min: 18, max: 65 },
    isActive: { type: DataType.BOOLEAN }
  }
}

// 生成10条数据
const data = generateData(10, config)
console.log(data)
```

## 支持的数据类型

| 类型 | 说明 | 配置选项 |
|------|------|----------|
| `STRING` | 随机字符串 | `length`, `minLength`, `maxLength`, `pattern`, `prefix`, `suffix` |
| `NUMBER` | 随机数字 | `min`, `max`, `decimals` |
| `BOOLEAN` | 随机布尔值 | - |
| `DATE` | 随机日期 | `startDate`, `endDate` |
| `EMAIL` | 随机邮箱地址 | - |
| `PHONE` | 随机手机号 | - |
| `NAME` | 随机中文姓名 | - |
| `ADDRESS` | 随机地址 | - |
| `UUID` | UUID字符串 | - |
| `URL` | 随机URL | - |
| `ENUM` | 枚举值 | `options` (必需) |
| `ARRAY` | 数组 | `arrayLength`, `minArrayLength`, `maxArrayLength`, `itemConfig` (必需) |
| `OBJECT` | 对象 | `properties` (必需) |

## 配置选项详解

### 字符串配置

```typescript
{
  type: DataType.STRING,
  length: 10,           // 固定长度
  minLength: 5,         // 最小长度
  maxLength: 15,        // 最大长度
  pattern: 'USER-{n}{n}{n}', // 模式匹配 ({n}=数字, {a}=小写字母, {A}=大写字母)
  prefix: 'PREFIX_',    // 前缀
  suffix: '_SUFFIX'     // 后缀
}
```

### 数字配置

```typescript
{
  type: DataType.NUMBER,
  min: 0,              // 最小值
  max: 100,            // 最大值
  decimals: 2          // 小数位数
}
```

### 日期配置

```typescript
{
  type: DataType.DATE,
  startDate: '2023-01-01',  // 开始日期
  endDate: new Date()       // 结束日期
}
```

### 枚举配置

```typescript
{
  type: DataType.ENUM,
  options: ['option1', 'option2', 'option3']  // 选项数组
}
```

### 数组配置

```typescript
{
  type: DataType.ARRAY,
  arrayLength: 5,          // 固定长度
  minArrayLength: 1,       // 最小长度
  maxArrayLength: 10,      // 最大长度
  itemConfig: {            // 数组项配置
    type: DataType.STRING,
    length: 8
  }
}
```

### 对象配置

```typescript
{
  type: DataType.OBJECT,
  properties: {
    id: { type: DataType.UUID },
    name: { type: DataType.STRING, length: 10 },
    tags: {
      type: DataType.ARRAY,
      itemConfig: { type: DataType.STRING }
    }
  }
}
```

### 自定义生成器

```typescript
{
  type: DataType.STRING,
  customGenerator: () => {
    return `CUSTOM_${Math.random().toString(36).substr(2, 9)}`
  }
}
```

## 高级用法示例

### 生成用户数据

```typescript
const userConfig: DataGeneratorConfig = {
  fields: {
    id: { type: DataType.UUID },
    username: { 
      type: DataType.STRING, 
      pattern: 'user_{n}{n}{n}' 
    },
    profile: {
      type: DataType.OBJECT,
      properties: {
        name: { type: DataType.NAME },
        email: { type: DataType.EMAIL },
        phone: { type: DataType.PHONE },
        address: { type: DataType.ADDRESS }
      }
    },
    preferences: {
      type: DataType.ARRAY,
      minArrayLength: 1,
      maxArrayLength: 5,
      itemConfig: {
        type: DataType.ENUM,
        options: ['sports', 'music', 'reading', 'gaming', 'cooking']
      }
    }
  }
}

const users = generateData(50, userConfig)
```

### 生成API响应数据

```typescript
const apiConfig: DataGeneratorConfig = {
  fields: {
    success: { type: DataType.BOOLEAN },
    code: { 
      type: DataType.NUMBER,
      customGenerator: () => Math.random() > 0.9 ? 500 : 200
    },
    data: {
      type: DataType.OBJECT,
      properties: {
        items: {
          type: DataType.ARRAY,
          minArrayLength: 0,
          maxArrayLength: 20,
          itemConfig: {
            type: DataType.OBJECT,
            properties: {
              id: { type: DataType.UUID },
              title: { type: DataType.STRING, minLength: 10, maxLength: 50 },
              price: { type: DataType.NUMBER, min: 1, max: 1000, decimals: 2 }
            }
          }
        },
        total: { type: DataType.NUMBER, min: 0, max: 1000 },
        page: { type: DataType.NUMBER, min: 1, max: 10 }
      }
    },
    timestamp: { type: DataType.DATE }
  }
}

const responses = generateData(10, apiConfig)
```

## API参考

### generateData(count, config)

批量生成数据

**参数:**
- `count`: 生成数据的条数
- `config`: 数据生成配置

**返回:** 生成的数据数组

### generateSingleData(config)

生成单条数据

**参数:**
- `config`: 数据生成配置

**返回:** 生成的单条数据

### DataGenerator类

核心数据生成器类，提供静态方法：

- `DataGenerator.generateData(count, config)`: 批量生成
- `DataGenerator.generateSingleItem(config)`: 生成单条

## 示例代码

查看 `dataGenerator.example.ts` 文件获取更多使用示例。

运行示例：

```bash
npx tsx src/utils/dataGenerator.example.ts
```

## 注意事项

1. 所有字段默认为必需字段，可以通过设置 `required: false` 来标记为可选
2. 自定义生成器函数会覆盖其他配置选项
3. 全局前缀和后缀只对字符串类型生效
4. 日期类型返回Date对象，如需字符串格式请使用自定义生成器