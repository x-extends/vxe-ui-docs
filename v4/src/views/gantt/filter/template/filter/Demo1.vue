<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #name_filter="{ column }">
        <vxe-input v-for="(option, index) in column.filters" :key="index" v-model="option.data" @change="changeNameFilterEvent(option)"></vxe-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: number
  address: string,
  start: string
  end: string
  progress: number
  title: string
}

const ganttRef = ref<VxeGanttInstance>()

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'title'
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
    {
      field: 'title',
      title: '任务名称',
      filters: [
        { data: '' }
      ],
      filterMethod ({ option, cellValue }) {
        return `${cellValue}`.toLowerCase().indexOf(`${option.data || ''}`.toLowerCase()) > -1
      },
      slots: {
        filter: 'name_filter'
      }
    },
    { field: 'num', title: '数量' }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: 234, start: '2024-03-01', end: '2024-03-05', progress: 35 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: 34, start: '2024-03-01', end: '2024-03-05', progress: 35 },
    { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: 12, start: '2024-03-01', end: '2024-03-05', progress: 70 }
  ]
})

const changeNameFilterEvent = (option: any) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.updateFilterOptionStatus(option, !!option.data)
  }
}
</script>
