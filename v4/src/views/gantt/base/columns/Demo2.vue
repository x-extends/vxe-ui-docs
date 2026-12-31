<template>
  <div>
    <vxe-button status="primary" @click="addColumn()">增加列</vxe-button>

    <vxe-gantt v-bind="ganttOptions">
      <template #attrHeader="{ column }">
        <span>{{ column.title }}</span>
        <vxe-button mode="text" status="error" @click="removeColumn(column.field)">删除</vxe-button>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
  start: string
  end: string
  progress: number
  title: string
}

const ganttOptions = reactive<VxeWithRequired<VxeGanttProps<RowVO>, 'columns'>>({
  border: true,
  loading: false,
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称' },
    { field: 'responsibleBy', title: '负责人' }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-01', end: '2024-03-04', progress: 10 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-03', end: '2024-03-08', progress: 17 },
    { id: 10003, title: '方案评审', responsibleBy: '产品经理', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-05', end: '2024-03-12', progress: 24 },
    { id: 10004, title: '方案设计', responsibleBy: '设计师', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-07', end: '2024-03-16', progress: 31 }
  ]
})

let keyFlag = 1

const addColumn = () => {
  ganttOptions.columns.push({
    field: `attr_${keyFlag}`,
    title: `列_${keyFlag}`,
    width: 140,
    slots: {
      header: 'attrHeader'
    }
  })
  keyFlag++
}

const removeColumn = (field: string) => {
  ganttOptions.columns = ganttOptions.columns.filter(item => item.field !== field)
}
</script>
