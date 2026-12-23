<template>
  <div>
    <div>已选：{{ selectSize }} 行</div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'name'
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
  height: 500,
  rowConfig: {
    keyField: 'id',
    isHover: true
  },
  checkboxConfig: {
    labelField: 'name',
    highlight: true
  },
  columns: [
    { type: 'checkbox', title: '姓名', width: 300 },
    { field: 'id', title: 'ID' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
    { id: 10005, name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
  ]
})

const selectSize = computed(() => {
  const $gantt = ganttRef.value
  if ($gantt) {
    const selectRecords = $gantt.getCheckboxRecords()
    return selectRecords.length
  }
  return 0
})
</script>
