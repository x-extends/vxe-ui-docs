<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #role_default="{ row }">
        <vxe-link :href="`https://vxeui.com?id=${row.id}`">{{ row.role }}</vxe-link>
      </template>

      <template #address_default="{ row }">
        <vxe-link :href="`https://vxeui.com?id=${row.id}&name=${row.name}`" status="error" target="_blank">{{ row.address }}</vxe-link>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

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

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'role', title: '岗位', width: 120, slots: { default: 'role_default' } },
        { field: 'address', title: '地址', width: 300, slots: { default: 'address_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
