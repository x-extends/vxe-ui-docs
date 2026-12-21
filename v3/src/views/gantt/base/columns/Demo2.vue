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

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'columns'> = {
      border: true,
      loading: false,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ]
    }

    const keyFlag = 1

    return {
      ganttOptions,
      keyFlag
    }
  },
  methods: {
    addColumn () {
      this.ganttOptions.columns.push({
        field: `attr_${this.keyFlag}`,
        title: `列_${this.keyFlag}`,
        width: 140,
        slots: {
          header: 'attrHeader'
        }
      })
      this.keyFlag++
    },
    removeColumn (field: string) {
      this.ganttOptions.columns = this.ganttOptions.columns.filter(item => item.field !== field)
    }
  }
})
</script>
