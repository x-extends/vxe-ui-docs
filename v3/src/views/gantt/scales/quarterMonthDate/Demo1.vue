<template>
  <div>
    <vxe-date-picker v-model="selectValue" type="quarter" @change="loadList()"></vxe-date-picker>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
  owner: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
      loading: false,
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskViewConfig: {
        scales: ['quarter', 'month', 'date'],
        tableStyle: {
          width: 320
        }
      },
      columns: [
        { field: 'title', title: '任务名称', width: 120 },
        { field: 'owner', title: '负责人', width: 100 },
        { field: 'start', title: '开始时间', width: 160 },
        { field: 'end', title: '结束时间', width: 160 }
      ],
      data: []
    }

    const selectValue = '2025-01-01'

    return {
      ganttOptions,
      selectValue
    }
  },
  methods: {
    // 模拟后端接口
    loadList () {
      this.ganttOptions.loading = true
      setTimeout(() => {
        const mockList: RowVO[] = []
        for (let i = 0; i < 10; i++) {
          const selectDate = XEUtils.toStringDate(this.selectValue || Date.now())
          selectDate.setDate(XEUtils.random(1, 12))
          const startDate = XEUtils.toDateString(selectDate)
          selectDate.setDate(XEUtils.random(13, 28))
          selectDate.setMonth(selectDate.getMonth() + XEUtils.random(0, 2))
          const endDate = XEUtils.toDateString(selectDate)
          mockList.push(
            { id: 10000 + i, title: `项目任务 ${i + 1}`, start: startDate, end: endDate, owner: ['项目经理', '前端工程师', '后端工程师', '测试工程师'][i % 4], progress: XEUtils.random(70, 100) }
          )
        }
        this.ganttOptions.loading = false
        this.ganttOptions.data = mockList
      }, 300)
    }
  },
  created () {
    this.loadList()
  }
})
</script>
