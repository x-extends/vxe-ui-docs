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
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string,
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance>()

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
  columns: [
    { type: 'checkbox', width: 60 },
    {
      field: 'name',
      title: '姓名',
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
    { field: 'sex', title: '性别' },
    { field: 'num', title: '数量' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
  ]
})

const changeNameFilterEvent = (option: any) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.updateFilterOptionStatus(option, !!option.data)
  }
}
</script>
