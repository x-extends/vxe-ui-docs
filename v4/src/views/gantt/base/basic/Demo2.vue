<template>
  <div>
    显示任务名称<vxe-switch v-model="showName"></vxe-switch>
    显示负责人<vxe-switch v-model="showResponsible"></vxe-switch>

    <vxe-gantt :columns="tableColumn" :data="tableData"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import type { VxeGanttPropTypes } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const showName = ref(true)
const showResponsible = ref(true)

const tableColumn = computed(() => {
  const defCols: VxeGanttPropTypes.Columns<RowVO> = [
    { type: 'seq', width: 70 }
  ]
  if (showName.value) {
    defCols.splice(1, 0, { field: 'title', title: '任务名称' })
  }
  if (showResponsible.value) {
    defCols.push({ field: 'responsibleBy', title: '负责人' })
  }
  return defCols
})

const tableData = ref<RowVO[]>([
  { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
  { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
  { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
  { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 }
])
</script>
