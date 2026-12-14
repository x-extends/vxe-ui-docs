<template>
  <div>
    <p>
      <vxe-button @click="toggleSelectRow(ganttOptions.data[1])">切换第二行选中</vxe-button>
      <vxe-button @click="setSelectRow([ganttOptions.data[2], ganttOptions.data[3]], true)">设置第三、四行选中</vxe-button>
      <vxe-button @click="selectAllEvent">设置所有行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">清除所有行选中</vxe-button>
      <vxe-button status="success" @click="getSelectEvent">获取已选</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGanttInstance, VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  parentId: number | null
  title: string
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const ganttOptions = reactive<VxeWithRequired<VxeGanttProps<RowVO>, 'data'>>({
  border: true,
  height: 500,
  rowConfig: {
    isHover: true
  },
  checkboxConfig: {
    checkField: 'isChecked'
  },
  treeConfig: {
    transform: true,
    rowField: 'id',
    parentField: 'parentId'
  },
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  columns: [
    { type: 'checkbox', width: 60 },
    { field: 'title', title: '任务名称', treeNode: true },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [
    { id: 10001, parentId: null, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 76 },
    { id: 10002, parentId: 10001, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 72 },
    { id: 10003, parentId: null, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 70 },
    { id: 10004, parentId: 10003, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 82 },
    { id: 10005, parentId: 10003, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 81 },
    { id: 10006, parentId: 10003, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 71 },
    { id: 10007, parentId: 10005, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 77 },
    { id: 10008, parentId: null, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 88 },
    { id: 10009, parentId: 10008, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 70 },
    { id: 10010, parentId: 10008, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 76 },
    { id: 10011, parentId: 10008, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 93 },
    { id: 10012, parentId: null, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 87 },
    { id: 10013, parentId: 10010, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 93 },
    { id: 10014, parentId: 10010, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 100 },
    { id: 10015, parentId: 10011, title: '功能测试', start: '2024-03-05', end: '2024-03-06', progress: 83 },
    { id: 10016, parentId: 10011, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 77 },
    { id: 10017, parentId: 10011, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 90 },
    { id: 10018, parentId: null, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 95 },
    { id: 10019, parentId: 10018, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 87 },
    { id: 10020, parentId: 10018, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 93 },
    { id: 10021, parentId: 10018, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 84 },
    { id: 10022, parentId: null, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 96 },
    { id: 10023, parentId: null, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 71 },
    { id: 10024, parentId: 10023, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 85 }
  ]
})

const toggleSelectRow = (row: RowVO) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.toggleCheckboxRow(row)
  }
}

const setSelectRow = (rows: RowVO[], checked: boolean) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.setCheckboxRow(rows, checked)
  }
}

const selectAllEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.setAllCheckboxRow(true)
  }
}

const clearSelectEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.clearCheckboxRow()
  }
}

const getSelectEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    const selectRecords = $gantt.getCheckboxRecords()
    VxeUI.modal.message({
      content: `当前页勾选：${selectRecords.length} 条`,
      status: 'success'
    })
  }
}
</script>
