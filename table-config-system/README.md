# VXE-Table 样式数据分离解决方案

一个优雅的表格配置系统，实现样式与数据完全分离，支持单元格合并、固定/动态数据处理等复杂需求。

## 🚀 核心特性

- **配置驱动**: 通过 JSON 配置定义表格结构，无需硬编码
- **数据分离**: 样式配置与业务数据完全分离，便于维护
- **智能合并**: 基于规则的单元格自动合并，支持复杂合并场景
- **类型化渲染**: 支持多种数据类型的自定义渲染（文本、数字、日期、状态等）
- **动态切换**: 运行时动态切换表格配置，适应不同业务场景
- **扩展友好**: 易于扩展新的列类型和样式规则

## 📦 快速开始

### 基本使用

```javascript
// 1. 创建表格构建器
const tableBuilder = new TableBuilder();

// 2. 设置配置
const config = {
  columns: [
    {
      field: 'name',
      title: '姓名',
      width: 100,
      cellType: 'text'
    },
    {
      field: 'age',
      title: '年龄',
      width: 80,
      cellType: 'number'
    }
  ],
  mergeRules: [
    {
      field: 'department',
      groupBy: 'department',
      direction: 'vertical'
    }
  ]
};

// 3. 设置数据
const data = [
  { name: '张三', age: 25, department: '技术部' },
  { name: '李四', age: 30, department: '技术部' },
  { name: '王五', age: 28, department: '销售部' }
];

// 4. 初始化
tableBuilder.setConfig(config).setData(data);

// 5. 获取处理后的数据和配置
const processedData = tableBuilder.getData();
const mergeConfig = tableBuilder.getMergeConfig();
```

### 在 Vue 中使用

```vue
<template>
  <vxe-table
    :data="processedData"
    :span-method="spanMethod"
    border
    stripe
  >
    <vxe-column
      v-for="column in config.columns"
      :key="column.field"
      :field="column.field"
      :title="column.title"
      :width="column.width"
    />
  </vxe-table>
</template>

<script>
export default {
  data() {
    return {
      tableBuilder: new TableBuilder(),
      processedData: [],
      config: {}
    };
  },
  methods: {
    spanMethod(params) {
      return this.tableBuilder.spanMethod(params);
    }
  }
};
</script>
```

## 🔧 配置说明

### 列配置 (Column Config)

```javascript
{
  field: 'fieldName',           // 字段名
  title: '列标题',               // 列标题
  width: 100,                   // 列宽
  minWidth: 80,                 // 最小宽度
  fixed: 'left',                // 固定位置: 'left' | 'right'
  align: 'center',              // 对齐方式: 'left' | 'center' | 'right'
  headerAlign: 'center',        // 表头对齐方式
  cellType: 'text',             // 单元格类型: 'text' | 'number' | 'date' | 'status'
  sortable: true,               // 是否可排序
  cellStyle: {                  // 单元格样式
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0'
  },
  headerCellStyle: {}           // 表头样式
}
```

### 合并规则 (Merge Rules)

```javascript
{
  field: 'department',          // 要合并的字段
  groupBy: 'department',        // 分组依据字段
  direction: 'vertical'         // 合并方向: 'vertical' | 'horizontal'
}
```

### 样式规则 (Cell Style Rules)

```javascript
{
  field: 'amount',              // 应用字段（可选）
  condition: (row, column) => { // 条件函数
    return row.amount > 1000;
  },
  style: {                      // 应用的样式
    color: '#67C23A',
    fontWeight: 'bold'
  }
}
```

### 数据处理器 (Data Processors)

```javascript
{
  field: 'total',               // 处理的字段
  handler: (value, row, index) => {  // 处理函数
    return row.q1 + row.q2 + row.q3 + row.q4;
  }
}
```

### 固定数据 (Fixed Data)

```javascript
{
  updateTime: () => new Date().toLocaleString(),  // 函数形式
  version: '1.0.0'                                // 静态值
}
```

## 🎯 高级用法

### 自定义单元格渲染

```javascript
// 在列配置中指定 cellType
{
  field: 'status',
  title: '状态',
  cellType: 'status'  // 会自动应用状态样式
}

// 或者使用自定义样式规则
{
  condition: (row, column) => {
    return column.field === 'status' && row.status === '已完成';
  },
  style: {
    color: '#67C23A',
    backgroundColor: '#f0f9ff'
  }
}
```

### 动态数据操作

```javascript
// 添加行
tableBuilder.addRow({
  name: '新员工',
  department: '技术部'
});

// 更新行
tableBuilder.updateRow(0, {
  name: '更新后的姓名'
});

// 删除行
tableBuilder.removeRow(1);

// 获取更新后的数据
const updatedData = tableBuilder.getData();
```

### 数据导出

```javascript
// 导出为 JSON
const jsonData = tableBuilder.export('json');

// 导出为 CSV
const csvData = tableBuilder.export('csv');
```

## 🎨 样式自定义

### 状态样式类

系统内置了多种状态样式：

- `.status-success` - 成功状态（绿色）
- `.status-warning` - 警告状态（橙色）
- `.status-danger` - 危险状态（红色）
- `.status-info` - 信息状态（蓝色）
- `.status-default` - 默认状态（灰色）

### 数字和日期格式化

```javascript
// 数字格式化
tableBuilder.formatNumber(1234567, {
  decimals: 2,
  thousandsSeparator: ',',
  prefix: '¥',
  suffix: '元'
});
// 输出: ¥1,234,567.00元

// 日期格式化
tableBuilder.formatDate('2023-12-25', 'YYYY年MM月DD日');
// 输出: 2023年12月25日
```

## 📋 完整示例

查看项目中的三个预设模板：

1. **财务报表** (`financial`) - 展示财务数据，支持季度合并和增长率计算
2. **组织架构** (`organization`) - 展示组织结构，支持大区和省份合并
3. **排班表** (`schedule`) - 展示员工排班，支持部门合并和工时计算

## 🚀 运行演示

1. 克隆项目到本地
2. 使用 HTTP 服务器打开 `index.html`
3. 体验不同模板的切换和功能

```bash
# 使用 Python 启动简单服务器
python -m http.server 8000

# 使用 Node.js serve
npx serve .

# 或者直接用浏览器打开 index.html
```

## 🔧 扩展开发

### 添加新的列类型

```javascript
// 在 TableBuilder 中扩展
TableBuilder.prototype.renderCustomCell = function(value, row, column) {
  // 自定义渲染逻辑
  return formattedValue;
};
```

### 添加新的合并规则

```javascript
// 扩展合并规则
const customMergeRule = {
  field: 'customField',
  groupBy: 'groupField',
  direction: 'horizontal',  // 水平合并
  customLogic: (data) => {
    // 自定义合并逻辑
  }
};
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

---

**注意**: 这个解决方案专门为 VXE-Table 设计，充分利用了 VXE-Table 的强大功能，实现了样式与数据的完美分离。