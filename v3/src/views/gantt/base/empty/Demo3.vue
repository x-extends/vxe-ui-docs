<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #empty>
        <span style="color: red;">
          <img src="https://vxeui.com/resource/img/546.gif">
          <p>不用再看了，没有更多数据了！</p>
        </span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  name: string
  role: string
  sex: string
  age: number
  date12: string
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 300,
      loading: false,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', width: 300 },
        { field: 'sex', title: '性别', width: 300 },
        { field: 'age', title: '年龄', width: 300 },
        { field: 'date12', title: '日期', width: 300 },
        { field: 'address', title: '地址', width: 300, showOverflow: true }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  created () {
    this.ganttOptions.loading = true
    setTimeout(() => {
      this.ganttOptions.data = []
      this.ganttOptions.loading = false
    }, 2000)
  }
})
</script>
