/**
 * 表格配置模板
 * 包含多种业务场景的配置示例
 */

// 财务报表配置
const financialTableConfig = {
  name: '财务报表',
  columns: [
    {
      field: 'department',
      title: '部门',
      width: 120,
      fixed: 'left',
      align: 'center',
      cellType: 'text',
      cellStyle: {
        fontWeight: 'bold',
        backgroundColor: '#f8f9fa'
      }
    },
    {
      field: 'category',
      title: '科目',
      width: 150,
      fixed: 'left',
      align: 'left',
      cellType: 'text'
    },
    {
      field: 'q1',
      title: 'Q1',
      width: 100,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center'
    },
    {
      field: 'q2',
      title: 'Q2',
      width: 100,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center'
    },
    {
      field: 'q3',
      title: 'Q3',
      width: 100,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center'
    },
    {
      field: 'q4',
      title: 'Q4',
      width: 100,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center'
    },
    {
      field: 'total',
      title: '合计',
      width: 120,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center',
      cellStyle: {
        fontWeight: 'bold',
        backgroundColor: '#fff2e8'
      }
    },
    {
      field: 'ratio',
      title: '同比增长',
      width: 100,
      align: 'right',
      cellType: 'text',
      headerAlign: 'center'
    }
  ],
  mergeRules: [
    {
      field: 'department',
      groupBy: 'department',
      direction: 'vertical'
    }
  ],
  cellStyleRules: [
    {
      field: 'total',
      condition: (row) => row.total > 1000000,
      style: {
        color: '#67C23A',
        fontWeight: 'bold'
      }
    },
    {
      field: 'ratio',
      condition: (row) => parseFloat(row.ratio) > 0,
      style: {
        color: '#67C23A'
      }
    },
    {
      field: 'ratio',
      condition: (row) => parseFloat(row.ratio) < 0,
      style: {
        color: '#F56C6C'
      }
    }
  ],
  fixedData: {
    updateTime: () => new Date().toLocaleString()
  },
  dataProcessors: [
    {
      field: 'total',
      handler: (value, row) => {
        return (row.q1 || 0) + (row.q2 || 0) + (row.q3 || 0) + (row.q4 || 0);
      }
    },
    {
      field: 'ratio',
      handler: (value, row) => {
        const growth = ((row.total - row.lastYear) / row.lastYear * 100).toFixed(1);
        return growth > 0 ? `+${growth}%` : `${growth}%`;
      }
    }
  ]
};

// 组织架构配置
const organizationTableConfig = {
  name: '组织架构',
  columns: [
    {
      field: 'region',
      title: '大区',
      width: 100,
      fixed: 'left',
      align: 'center',
      cellType: 'text',
      cellStyle: {
        fontWeight: 'bold',
        backgroundColor: '#f0f9ff'
      }
    },
    {
      field: 'province',
      title: '省份',
      width: 120,
      align: 'center',
      cellType: 'text',
      cellStyle: {
        backgroundColor: '#f8fafc'
      }
    },
    {
      field: 'city',
      title: '城市',
      width: 120,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'office',
      title: '办事处',
      width: 150,
      align: 'left',
      cellType: 'text'
    },
    {
      field: 'manager',
      title: '负责人',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'phone',
      title: '联系电话',
      width: 130,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'employees',
      title: '员工数量',
      width: 100,
      align: 'right',
      cellType: 'number',
      headerAlign: 'center'
    },
    {
      field: 'status',
      title: '状态',
      width: 80,
      align: 'center',
      cellType: 'status'
    }
  ],
  mergeRules: [
    {
      field: 'region',
      groupBy: 'region',
      direction: 'vertical'
    },
    {
      field: 'province',
      groupBy: 'province',
      direction: 'vertical'
    }
  ],
  cellStyleRules: [
    {
      field: 'employees',
      condition: (row) => row.employees > 50,
      style: {
        color: '#409EFF',
        fontWeight: 'bold'
      }
    }
  ]
};

// 排班表配置
const scheduleTableConfig = {
  name: '排班表',
  columns: [
    {
      field: 'employee',
      title: '员工姓名',
      width: 100,
      fixed: 'left',
      align: 'center',
      cellType: 'text',
      cellStyle: {
        fontWeight: 'bold'
      }
    },
    {
      field: 'department',
      title: '部门',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'position',
      title: '职位',
      width: 120,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'monday',
      title: '周一',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'tuesday',
      title: '周二',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'wednesday',
      title: '周三',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'thursday',
      title: '周四',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'friday',
      title: '周五',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'saturday',
      title: '周六',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'sunday',
      title: '周日',
      width: 100,
      align: 'center',
      cellType: 'text'
    },
    {
      field: 'totalHours',
      title: '总工时',
      width: 80,
      align: 'right',
      cellType: 'number',
      cellStyle: {
        fontWeight: 'bold',
        backgroundColor: '#f0f9ff'
      }
    }
  ],
  mergeRules: [
    {
      field: 'department',
      groupBy: 'department',
      direction: 'vertical'
    }
  ],
  cellStyleRules: [
    {
      condition: (row, column) => {
        const dayFields = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        return dayFields.includes(column.field) && row[column.field] === '休息';
      },
      style: {
        backgroundColor: '#fef2f2',
        color: '#dc2626'
      }
    },
    {
      condition: (row, column) => {
        const dayFields = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        return dayFields.includes(column.field) && row[column.field] === '加班';
      },
      style: {
        backgroundColor: '#fff7ed',
        color: '#ea580c'
      }
    },
    {
      field: 'totalHours',
      condition: (row) => row.totalHours > 40,
      style: {
        color: '#dc2626',
        fontWeight: 'bold'
      }
    }
  ],
  dataProcessors: [
    {
      field: 'totalHours',
      handler: (value, row) => {
        const dayFields = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        let total = 0;
        dayFields.forEach(day => {
          if (row[day] && row[day] !== '休息') {
            if (row[day] === '全天') total += 8;
            else if (row[day] === '半天') total += 4;
            else if (row[day] === '加班') total += 10;
          }
        });
        return total;
      }
    }
  ]
};

// 示例数据生成器
const dataGenerators = {
  financial: () => [
    {
      department: '销售部',
      category: '销售收入',
      q1: 2500000,
      q2: 2800000,
      q3: 3200000,
      q4: 3500000,
      lastYear: 10800000
    },
    {
      department: '销售部',
      category: '销售成本',
      q1: 1500000,
      q2: 1680000,
      q3: 1920000,
      q4: 2100000,
      lastYear: 6480000
    },
    {
      department: '销售部',
      category: '毛利润',
      q1: 1000000,
      q2: 1120000,
      q3: 1280000,
      q4: 1400000,
      lastYear: 4320000
    },
    {
      department: '技术部',
      category: '研发费用',
      q1: 800000,
      q2: 850000,
      q3: 900000,
      q4: 950000,
      lastYear: 3200000
    },
    {
      department: '技术部',
      category: '设备采购',
      q1: 200000,
      q2: 150000,
      q3: 300000,
      q4: 250000,
      lastYear: 720000
    },
    {
      department: '行政部',
      category: '办公费用',
      q1: 120000,
      q2: 110000,
      q3: 130000,
      q4: 140000,
      lastYear: 480000
    }
  ],
  
  organization: () => [
    {
      region: '华东大区',
      province: '上海市',
      city: '上海',
      office: '上海总部',
      manager: '张三',
      phone: '021-12345678',
      employees: 120,
      status: '正常'
    },
    {
      region: '华东大区',
      province: '江苏省',
      city: '南京',
      office: '南京分公司',
      manager: '李四',
      phone: '025-87654321',
      employees: 80,
      status: '正常'
    },
    {
      region: '华东大区',
      province: '江苏省',
      city: '苏州',
      office: '苏州办事处',
      manager: '王五',
      phone: '0512-98765432',
      employees: 45,
      status: '正常'
    },
    {
      region: '华南大区',
      province: '广东省',
      city: '广州',
      office: '广州分公司',
      manager: '赵六',
      phone: '020-11223344',
      employees: 95,
      status: '正常'
    },
    {
      region: '华南大区',
      province: '广东省',
      city: '深圳',
      office: '深圳办事处',
      manager: '钱七',
      phone: '0755-55667788',
      employees: 67,
      status: '正常'
    },
    {
      region: '华北大区',
      province: '北京市',
      city: '北京',
      office: '北京分公司',
      manager: '孙八',
      phone: '010-99887766',
      employees: 88,
      status: '待审核'
    }
  ],
  
  schedule: () => [
    {
      employee: '张三',
      department: '技术部',
      position: '前端工程师',
      monday: '全天',
      tuesday: '全天',
      wednesday: '全天',
      thursday: '全天',
      friday: '全天',
      saturday: '休息',
      sunday: '休息'
    },
    {
      employee: '李四',
      department: '技术部',
      position: '后端工程师',
      monday: '全天',
      tuesday: '全天',
      wednesday: '全天',
      thursday: '全天',
      friday: '半天',
      saturday: '休息',
      sunday: '休息'
    },
    {
      employee: '王五',
      department: '技术部',
      position: '测试工程师',
      monday: '全天',
      tuesday: '全天',
      wednesday: '休息',
      thursday: '全天',
      friday: '全天',
      saturday: '加班',
      sunday: '休息'
    },
    {
      employee: '赵六',
      department: '销售部',
      position: '销售经理',
      monday: '全天',
      tuesday: '全天',
      wednesday: '全天',
      thursday: '全天',
      friday: '全天',
      saturday: '半天',
      sunday: '休息'
    },
    {
      employee: '钱七',
      department: '销售部',
      position: '销售代表',
      monday: '全天',
      tuesday: '全天',
      wednesday: '全天',
      thursday: '休息',
      friday: '全天',
      saturday: '全天',
      sunday: '休息'
    },
    {
      employee: '孙八',
      department: '行政部',
      position: '人事专员',
      monday: '全天',
      tuesday: '全天',
      wednesday: '全天',
      thursday: '全天',
      friday: '全天',
      saturday: '休息',
      sunday: '休息'
    }
  ]
};

// 动态数据生成器
const dynamicDataGenerators = {
  financial: () => ({
    department: ['市场部', '产品部', '运营部'][Math.floor(Math.random() * 3)],
    category: ['运营费用', '推广费用', '维护费用'][Math.floor(Math.random() * 3)],
    q1: Math.floor(Math.random() * 500000) + 100000,
    q2: Math.floor(Math.random() * 500000) + 100000,
    q3: Math.floor(Math.random() * 500000) + 100000,
    q4: Math.floor(Math.random() * 500000) + 100000,
    lastYear: Math.floor(Math.random() * 2000000) + 500000
  }),
  
  organization: () => ({
    region: ['西南大区', '东北大区', '西北大区'][Math.floor(Math.random() * 3)],
    province: ['四川省', '重庆市', '云南省'][Math.floor(Math.random() * 3)],
    city: ['成都', '重庆', '昆明'][Math.floor(Math.random() * 3)],
    office: '新增办事处',
    manager: '新员工',
    phone: '028-12345678',
    employees: Math.floor(Math.random() * 100) + 10,
    status: ['正常', '待审核'][Math.floor(Math.random() * 2)]
  }),
  
  schedule: () => {
    const names = ['新员工A', '新员工B', '新员工C'];
    const departments = ['技术部', '销售部', '行政部'];
    const positions = ['实习生', '助理', '专员'];
    const shifts = ['全天', '半天', '休息'];
    
    return {
      employee: names[Math.floor(Math.random() * names.length)],
      department: departments[Math.floor(Math.random() * departments.length)],
      position: positions[Math.floor(Math.random() * positions.length)],
      monday: shifts[Math.floor(Math.random() * shifts.length)],
      tuesday: shifts[Math.floor(Math.random() * shifts.length)],
      wednesday: shifts[Math.floor(Math.random() * shifts.length)],
      thursday: shifts[Math.floor(Math.random() * shifts.length)],
      friday: shifts[Math.floor(Math.random() * shifts.length)],
      saturday: shifts[Math.floor(Math.random() * shifts.length)],
      sunday: shifts[Math.floor(Math.random() * shifts.length)]
    };
  }
};

// 配置模板映射
const tableConfigs = {
  financial: financialTableConfig,
  organization: organizationTableConfig,
  schedule: scheduleTableConfig
};

// 导出到全局
if (typeof window !== 'undefined') {
  window.tableConfigs = tableConfigs;
  window.dataGenerators = dataGenerators;
  window.dynamicDataGenerators = dynamicDataGenerators;
}