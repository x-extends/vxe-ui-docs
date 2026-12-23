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

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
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
        { type: 'checkbox', width: 60, slots: { header: 'checkbox_header', checkbox: 'checkbox_cell' } },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    toggleAllCheckboxEvent  () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleAllCheckboxRow()
      }
    },
    toggleCheckboxEvent  (row: RowVO) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleCheckboxRow(row)
      }
    },
    selectRowEvent  (row: RowVO, checked: boolean) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setCheckboxRow(row, checked)
      }
    }
  }
})
</script>
