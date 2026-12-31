<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  bankCard: string
  time: number
  date: string
  amount: number
  num: number
  num7: number
  num8: number
  num9: number
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const participantList = [
      { label: '测试', value: '0' },
      { label: '前端', value: '1' }
    ]

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      showFooter: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        {
          field: 'num',
          title: '数量',
          formatter ({ cellValue }) {
            return XEUtils.commafy(Number(cellValue), { digits: 2 })
          },
          headerFormatter ({ cellValue }) {
            return `标题：${cellValue}`
          },
          footerFormatter ({ cellValue }) {
            return XEUtils.commafy(Number(cellValue), { digits: 2 })
          }
        },
        {
          field: 'responsibleBy',
          title: '负责人',
          formatter ({ cellValue }) {
            const item = participantList.find(item => item.value === cellValue)
            return item ? item.label : cellValue
          }
        },
        {
          field: 'time',
          title: '时间',
          formatter ({ cellValue }) {
            return XEUtils.toDateString(cellValue, 'yyyy-MM-dd HH:ss:mm')
          }
        }
      ],
      data: [
        { id: 10001, title: '项目立项', bankCard: '6222525678789432', time: 1599320111520, date: '2020-11-14T07:14:41.000Z', amount: 998.3, num: 863.345, num7: 863.345, num8: 863.345, num9: 863.345, start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, title: '需求确认', bankCard: '6222525675674564', time: 1590820967410, date: '2022-10-24T08:14:18.000Z', amount: 777776536.3, num: 854.7789, num7: 854.7789, num8: 854.7789, num9: 854.7789, start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, title: '方案评审', bankCard: '6222525477686963', time: 1599390785410, date: '2020-09-04T06:08:25.000Z', amount: 253.486, num: 963.1456, num7: 963.1456, num8: 963.1456, num9: 963.1456, start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, title: '方案设计', bankCard: '6222525678678946', time: 1597385230710, date: '2019-10-20T20:40:20.000Z', amount: 9990000.66, num: 963.9856, num7: 963.9856, num8: 963.9856, num9: 963.9856, start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ],
      footerData: [
        { seq: '合计', num: 15236.9844 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
