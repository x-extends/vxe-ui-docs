<template>
  <div>
    显示name<vxe-switch v-model="showName"></vxe-switch>
    显示address<vxe-switch v-model="showAddress"></vxe-switch>

    <vxe-gantt :columns="tableColumn" :data="tableData"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import type { VxeGanttPropTypes } from 'vxe-gantt'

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

const showName = ref(true)
const showAddress = ref(true)

const tableColumn = computed(() => {
  const defCols: VxeGanttPropTypes.Columns<RowVO> = [
    { type: 'seq', width: 70 },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' }
  ]
  if (showName.value) {
    defCols.splice(1, 0, { field: 'name', title: '姓名' })
  }
  if (showAddress.value) {
    defCols.push({ field: 'address', title: '地址' })
  }
  return defCols
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-04', progress: 10 },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-03', end: '2024-03-08', progress: 17 },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-05', end: '2024-03-12', progress: 24 },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-07', end: '2024-03-16', progress: 31 }
])
</script>
