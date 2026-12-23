<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #name_default="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #nickname_default="{ row }">
        <vxe-input v-model="row.nickname"></vxe-input>
      </template>
      <template #role_default="{ row }">
        <vxe-input v-model="row.role"></vxe-input>
      </template>
      <template #age_default="{ row }">
        <vxe-number-input v-model="row.age"></vxe-number-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  age: number | null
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
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, slots: { default: 'name_default' } },
        { field: 'nickname', title: '昵称', width: 300, slots: { default: 'nickname_default' } },
        { field: 'role', title: '岗位', width: 300, slots: { default: 'role_default' } },
        { field: 'age', title: '年龄', width: 140, slots: { default: 'age_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname1', role: '开发工程师', age: null },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname2', role: '测试工程师', age: 41 },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname3', role: '产品经理', age: 58 },
        { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname4', role: '开发工程师', age: 37 },
        { id: 10005, name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname5', role: '测试工程师', age: 20 },
        { id: 10006, name: '李四6', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname6', role: '测试工程师', age: 39 },
        { id: 10007, name: '王五7', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname7', role: '开发工程师', age: 22 },
        { id: 10008, name: '赵六8', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname8', role: '开发工程师', age: 29 },
        { id: 10009, name: '张三9', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname9', role: '测试工程师', age: 22 },
        { id: 10010, name: '李四10', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname10', role: '产品经理', age: 33 },
        { id: 10011, name: '王五11', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname11', role: '开发工程师', age: 45 },
        { id: 10012, name: '赵六12', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname12', role: '测试工程师', age: 27 },
        { id: 10013, name: '张三13', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname13', role: '开发工程师', age: 31 },
        { id: 10014, name: '李四14', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname14', role: '产品经理', age: 50 },
        { id: 10015, name: '王五15', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname15', role: '测试工程师', age: 24 },
        { id: 10016, name: '赵六16', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname16', role: '开发工程师', age: 36 },
        { id: 10017, name: '张三17', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname17', role: '测试工程师', age: 28 },
        { id: 10018, name: '李四18', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname18', role: '产品经理', age: 42 },
        { id: 10019, name: '王五19', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname19', role: '开发工程师', age: 25 },
        { id: 10020, name: '赵六20', start: '2024-03-01', end: '2024-03-05', progress: 50, nickname: 'Nickname20', role: '测试工程师', age: 34 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
