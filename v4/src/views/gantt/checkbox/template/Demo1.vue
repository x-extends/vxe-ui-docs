<template>
  <div>
    <vxe-button @click="selectRowEvent(ganttOptions.data[1], true)">选中第二行</vxe-button>
    <vxe-button @click="selectRowEvent(ganttOptions.data[1], false)">取消选中第二行</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #checkbox_header="{ checked, indeterminate }">
        <span class="custom-checkbox" @click.stop="toggleAllCheckboxEvent">
          <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
          <i v-else-if="checked" class="vxe-icon-square-checked"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
        </span>
      </template>

      <template #checkbox_cell="{ row, checked, indeterminate }">
        <span class="custom-checkbox" @click.stop="toggleCheckboxEvent(row)">
          <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
          <i v-else-if="checked" class="vxe-icon-square-checked"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
        </span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGanttInstance, VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: number
  start: string
  end: string
  progress: number
  title: string
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const ganttOptions = reactive<VxeWithRequired<VxeGanttProps<RowVO>, 'data'>>({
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
  rowConfig: {
    keyField: 'id'
  },
  columns: [
    { type: 'checkbox', width: 60, slots: { header: 'checkbox_header', checkbox: 'checkbox_cell' } },
    { field: 'title', title: '任务名称' },
    { field: 'num', title: '数量' }
  ],
  data: [
    { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', num: 234 },
    { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', num: 34 },
    { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', num: 12 }
  ]
})

const toggleAllCheckboxEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.toggleAllCheckboxRow()
  }
}

const toggleCheckboxEvent = (row: RowVO) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.toggleCheckboxRow(row)
  }
}
const selectRowEvent = (row: RowVO, checked: boolean) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.setCheckboxRow(row, checked)
  }
}
</script>
