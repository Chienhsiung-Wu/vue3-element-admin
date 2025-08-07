// Vue 应用入口
const { createApp, ref, reactive, computed, onMounted, nextTick } = Vue;

// 创建Vue应用
createApp({
  setup() {
    // 响应式数据
    const currentTemplate = ref('financial');
    const currentTemplateName = ref('财务报表');
    const loading = ref(false);
    const mergeEnabled = ref(true);
    
    // 表格实例引用
    const tableRef = ref(null);
    
    // 表格构建器实例
    let tableBuilder = null;
    
    // 当前表格配置
    const currentTableConfig = ref({});
    
    // 处理后的表格数据
    const processedTableData = ref([]);
    
    // 合并配置
    const mergeConfig = ref([]);
    
    // 初始化表格构建器
    const initTableBuilder = () => {
      tableBuilder = new TableBuilder();
      
      // 设置配置和数据
      const config = tableConfigs[currentTemplate.value];
      const data = dataGenerators[currentTemplate.value]();
      
      tableBuilder.setConfig(config).setData(data);
      
      // 更新响应式数据
      currentTableConfig.value = config;
      processedTableData.value = tableBuilder.getData();
      mergeConfig.value = mergeEnabled.value ? tableBuilder.getMergeConfig() : [];
    };
    
    // 切换模板
    const switchTemplate = async (templateKey) => {
      loading.value = true;
      
      try {
        await new Promise(resolve => setTimeout(resolve, 300)); // 模拟加载
        
        currentTemplate.value = templateKey;
        currentTemplateName.value = tableConfigs[templateKey].name;
        
        initTableBuilder();
        
        await nextTick();
      } finally {
        loading.value = false;
      }
    };
    
    // 添加动态数据
    const addDynamicData = () => {
      if (!tableBuilder) return;
      
      const generator = dynamicDataGenerators[currentTemplate.value];
      const newData = generator();
      
      tableBuilder.addRow(newData);
      processedTableData.value = tableBuilder.getData();
      
      // 更新合并配置
      if (mergeEnabled.value) {
        mergeConfig.value = tableBuilder.getMergeConfig();
      }
    };
    
    // 切换合并功能
    const toggleMerge = () => {
      mergeEnabled.value = !mergeEnabled.value;
      
      if (mergeEnabled.value && tableBuilder) {
        mergeConfig.value = tableBuilder.getMergeConfig();
      } else {
        mergeConfig.value = [];
      }
    };
    
    // 自定义合并方法
    const spanMethod = (params) => {
      if (!mergeEnabled.value || !tableBuilder) {
        return { rowspan: 1, colspan: 1 };
      }
      
      return tableBuilder.spanMethod(params);
    };
    
    // 获取单元格值
    const getCellValue = (row, field) => {
      return row[field] ?? '';
    };
    
    // 获取单元格样式
    const getCellStyle = (row, column) => {
      if (!tableBuilder) return {};
      return tableBuilder.getCellStyle(row, column);
    };
    
    // 格式化数字
    const formatNumber = (value) => {
      if (!tableBuilder) return value;
      return tableBuilder.formatNumber(value, {
        decimals: 0,
        thousandsSeparator: ',',
        prefix: '¥'
      });
    };
    
    // 格式化日期
    const formatDate = (value) => {
      if (!tableBuilder) return value;
      return tableBuilder.formatDate(value);
    };
    
    // 获取状态样式类
    const getStatusClass = (status) => {
      if (!tableBuilder) return '';
      return tableBuilder.getStatusClass(status);
    };
    
    // 导出数据
    const exportData = (format = 'json') => {
      if (!tableBuilder) return;
      
      try {
        const exportedData = tableBuilder.export(format);
        
        // 创建下载链接
        const blob = new Blob([exportedData], { 
          type: format === 'json' ? 'application/json' : 'text/csv' 
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `table-data.${format}`;
        link.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error('导出失败:', error);
      }
    };
    
    // 组件挂载时初始化
    onMounted(() => {
      initTableBuilder();
    });
    
    // 添加样式处理
    const addStatusStyles = () => {
      if (document.getElementById('status-styles')) return;
      
      const styles = `
        <style id="status-styles">
          .status-success {
            color: #67C23A;
            background-color: #f0f9ff;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
          }
          .status-warning {
            color: #E6A23C;
            background-color: #fef9e7;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
          }
          .status-danger {
            color: #F56C6C;
            background-color: #fef2f2;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
          }
          .status-info {
            color: #409EFF;
            background-color: #f0f9ff;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
          }
          .status-default {
            color: #909399;
            background-color: #f5f7fa;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
          }
          .number-cell {
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-weight: 500;
          }
          .date-cell {
            color: #606266;
            font-size: 13px;
          }
          
          /* VXE Table 样式定制 */
          .vxe-table .vxe-header--column {
            background-color: #fafafa !important;
            font-weight: 600;
          }
          .vxe-table .vxe-body--row:hover {
            background-color: #f5f7fa !important;
          }
          .vxe-table .vxe-body--column.col--fixed {
            background-color: #fcfcfc;
          }
          
          /* 自定义滚动条 */
          .vxe-table .vxe-table--body-wrapper::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          .vxe-table .vxe-table--body-wrapper::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
          }
          .vxe-table .vxe-table--body-wrapper::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 4px;
          }
          .vxe-table .vxe-table--body-wrapper::-webkit-scrollbar-thumb:hover {
            background: #a8a8a8;
          }
        </style>
      `;
      document.head.insertAdjacentHTML('beforeend', styles);
    };
    
    // 添加样式
    onMounted(() => {
      addStatusStyles();
    });
    
    return {
      // 响应式数据
      currentTemplate,
      currentTemplateName,
      loading,
      mergeEnabled,
      tableRef,
      currentTableConfig,
      processedTableData,
      mergeConfig,
      
      // 方法
      switchTemplate,
      addDynamicData,
      toggleMerge,
      spanMethod,
      getCellValue,
      getCellStyle,
      formatNumber,
      formatDate,
      getStatusClass,
      exportData
    };
  }
}).use(VxeUI).use(VXETable).mount('#app');