/**
 * VXE-Table 表格构建器
 * 实现样式与数据分离的表格配置系统
 */
class TableBuilder {
  constructor() {
    this.config = null;
    this.rawData = [];
    this.processedData = [];
    this.mergeRules = [];
    this.cellStyleRules = [];
  }

  /**
   * 设置表格配置
   * @param {Object} config 表格配置对象
   */
  setConfig(config) {
    this.config = { ...config };
    this.mergeRules = config.mergeRules || [];
    this.cellStyleRules = config.cellStyleRules || [];
    return this;
  }

  /**
   * 设置原始数据
   * @param {Array} data 原始数据数组
   */
  setData(data) {
    this.rawData = [...data];
    this.processData();
    return this;
  }

  /**
   * 处理数据，应用数据转换规则
   */
  processData() {
    this.processedData = this.rawData.map((row, index) => {
      const processedRow = { ...row, _index: index };
      
      // 应用数据处理规则
      if (this.config?.dataProcessors) {
        this.config.dataProcessors.forEach(processor => {
          if (typeof processor.handler === 'function') {
            processedRow[processor.field] = processor.handler(row[processor.field], row, index);
          }
        });
      }

      // 处理固定数据
      if (this.config?.fixedData) {
        Object.keys(this.config.fixedData).forEach(field => {
          const fixedValue = this.config.fixedData[field];
          if (typeof fixedValue === 'function') {
            processedRow[field] = fixedValue(row, index);
          } else {
            processedRow[field] = fixedValue;
          }
        });
      }

      return processedRow;
    });
  }

  /**
   * 获取处理后的数据
   */
  getData() {
    return this.processedData;
  }

  /**
   * 获取合并配置
   */
  getMergeConfig() {
    if (!this.mergeRules.length) return [];
    
    const mergeConfig = [];
    
    this.mergeRules.forEach(rule => {
      const merges = this.calculateMerges(rule);
      mergeConfig.push(...merges);
    });

    return mergeConfig;
  }

  /**
   * 计算单元格合并
   * @param {Object} rule 合并规则
   */
  calculateMerges(rule) {
    const merges = [];
    const { field, groupBy, direction = 'vertical' } = rule;
    
    if (direction === 'vertical') {
      // 垂直合并
      let currentGroup = null;
      let startRow = 0;
      let count = 0;

      this.processedData.forEach((row, index) => {
        const groupValue = groupBy ? row[groupBy] : row[field];
        
        if (currentGroup === null || currentGroup !== groupValue) {
          // 处理上一组的合并
          if (count > 1) {
            merges.push({
              row: startRow,
              col: this.getColumnIndex(field),
              rowspan: count,
              colspan: 1
            });
          }
          
          // 开始新组
          currentGroup = groupValue;
          startRow = index;
          count = 1;
        } else {
          count++;
        }
      });

      // 处理最后一组
      if (count > 1) {
        merges.push({
          row: startRow,
          col: this.getColumnIndex(field),
          rowspan: count,
          colspan: 1
        });
      }
    }

    return merges;
  }

  /**
   * 获取列索引
   * @param {String} field 字段名
   */
  getColumnIndex(field) {
    return this.config.columns.findIndex(col => col.field === field);
  }

  /**
   * 自定义合并方法
   * @param {Object} params vxe-table 合并参数
   */
  spanMethod({ row, column, rowIndex, columnIndex }) {
    if (!this.mergeRules.length) return { rowspan: 1, colspan: 1 };

    // 查找对应的合并规则
    const rule = this.mergeRules.find(r => 
      this.getColumnIndex(r.field) === columnIndex
    );

    if (!rule) return { rowspan: 1, colspan: 1 };

    return this.getSpanForCell(rule, row, rowIndex, columnIndex);
  }

  /**
   * 获取单元格的合并信息
   * @param {Object} rule 合并规则
   * @param {Object} row 当前行数据
   * @param {Number} rowIndex 行索引
   * @param {Number} columnIndex 列索引
   */
  getSpanForCell(rule, row, rowIndex, columnIndex) {
    const { field, groupBy } = rule;
    const currentValue = groupBy ? row[groupBy] : row[field];
    
    // 检查是否是合并区域的起始位置
    const isStartOfMerge = rowIndex === 0 || 
      (groupBy ? this.processedData[rowIndex - 1][groupBy] : this.processedData[rowIndex - 1][field]) !== currentValue;

    if (!isStartOfMerge) {
      return { rowspan: 0, colspan: 0 };
    }

    // 计算合并的行数
    let mergeCount = 1;
    for (let i = rowIndex + 1; i < this.processedData.length; i++) {
      const nextValue = groupBy ? this.processedData[i][groupBy] : this.processedData[i][field];
      if (nextValue === currentValue) {
        mergeCount++;
      } else {
        break;
      }
    }

    return { rowspan: mergeCount, colspan: 1 };
  }

  /**
   * 获取单元格样式
   * @param {Object} row 行数据
   * @param {Object} column 列配置
   */
  getCellStyle(row, column) {
    const styles = {};
    
    // 应用全局样式规则
    this.cellStyleRules.forEach(rule => {
      if (this.matchStyleRule(rule, row, column)) {
        Object.assign(styles, rule.style);
      }
    });

    // 应用列级别的样式
    if (column.cellStyle) {
      if (typeof column.cellStyle === 'function') {
        Object.assign(styles, column.cellStyle(row, column));
      } else {
        Object.assign(styles, column.cellStyle);
      }
    }

    return styles;
  }

  /**
   * 匹配样式规则
   * @param {Object} rule 样式规则
   * @param {Object} row 行数据
   * @param {Object} column 列配置
   */
  matchStyleRule(rule, row, column) {
    if (rule.field && rule.field !== column.field) return false;
    
    if (rule.condition) {
      return rule.condition(row, column);
    }

    if (rule.value !== undefined) {
      return row[column.field] === rule.value;
    }

    return true;
  }

  /**
   * 格式化数字
   * @param {Number} value 数值
   * @param {Object} options 格式化选项
   */
  formatNumber(value, options = {}) {
    if (value === null || value === undefined || value === '') return '';
    
    const {
      decimals = 2,
      thousandsSeparator = ',',
      decimalSeparator = '.',
      prefix = '',
      suffix = ''
    } = options;

    const num = parseFloat(value);
    if (isNaN(num)) return value;

    let formattedNum = num.toFixed(decimals);
    
    // 添加千位分隔符
    if (thousandsSeparator) {
      const parts = formattedNum.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator);
      formattedNum = parts.join(decimalSeparator);
    }

    return prefix + formattedNum + suffix;
  }

  /**
   * 格式化日期
   * @param {String|Date} value 日期值
   * @param {String} format 格式字符串
   */
  formatDate(value, format = 'YYYY-MM-DD') {
    if (!value) return '';
    
    const date = new Date(value);
    if (isNaN(date.getTime())) return value;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds);
  }

  /**
   * 添加动态数据
   * @param {Object} newRow 新行数据
   */
  addRow(newRow) {
    this.rawData.push(newRow);
    this.processData();
    return this;
  }

  /**
   * 删除行
   * @param {Number} index 行索引
   */
  removeRow(index) {
    this.rawData.splice(index, 1);
    this.processData();
    return this;
  }

  /**
   * 更新行数据
   * @param {Number} index 行索引
   * @param {Object} updates 更新数据
   */
  updateRow(index, updates) {
    if (this.rawData[index]) {
      Object.assign(this.rawData[index], updates);
      this.processData();
    }
    return this;
  }

  /**
   * 获取状态样式类
   * @param {String} status 状态值
   */
  getStatusClass(status) {
    const statusMap = {
      'success': 'status-success',
      'warning': 'status-warning',
      'danger': 'status-danger',
      'info': 'status-info',
      '正常': 'status-success',
      '警告': 'status-warning',
      '异常': 'status-danger',
      '待审核': 'status-info'
    };
    
    return statusMap[status] || 'status-default';
  }

  /**
   * 验证配置
   */
  validateConfig() {
    if (!this.config) {
      throw new Error('Table config is required');
    }

    if (!this.config.columns || !Array.isArray(this.config.columns)) {
      throw new Error('Columns configuration is required and should be an array');
    }

    // 验证列配置
    this.config.columns.forEach((column, index) => {
      if (!column.field && !column.type) {
        console.warn(`Column at index ${index} missing field or type`);
      }
    });

    return true;
  }

  /**
   * 导出数据
   * @param {String} format 导出格式 (json|csv)
   */
  export(format = 'json') {
    switch (format.toLowerCase()) {
      case 'json':
        return JSON.stringify(this.processedData, null, 2);
      case 'csv':
        return this.exportToCsv();
      default:
        throw new Error(`Unsupported export format: ${format}`);
    }
  }

  /**
   * 导出为 CSV
   */
  exportToCsv() {
    if (!this.processedData.length) return '';

    const headers = this.config.columns
      .filter(col => col.field)
      .map(col => col.title || col.field);
    
    const rows = this.processedData.map(row => 
      this.config.columns
        .filter(col => col.field)
        .map(col => row[col.field] || '')
    );

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    return csvContent;
  }
}

// 工厂函数
function createTableBuilder() {
  return new TableBuilder();
}

// 导出到全局
if (typeof window !== 'undefined') {
  window.TableBuilder = TableBuilder;
  window.createTableBuilder = createTableBuilder;
}