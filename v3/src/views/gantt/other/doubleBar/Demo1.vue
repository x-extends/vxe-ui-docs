<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttTaskType } from 'vxe-gantt'
import type { VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  planStartDate: string
  planEndDate: string
  planProgress: number
  actualStartDate: string
  actualEndDate: string
  actualProgress: number
}

interface DoubleRowVO extends RowVO {
  flag?: 1 | 2 | 3
  newId: string
  newParentId: string | null
  newTitle: string | null
  start: string
  end: string
  progress: number
  type?: string
  title: string
}

// 将实际和计划一分二
const handleMultiTask = (list: RowVO[]) => {
  const multiRest: DoubleRowVO[] = []
  list.forEach((item) => {
    const groupRow: DoubleRowVO = {
      ...item,
      newTitle: `${item.title}`,
      flag: 3,
      newId: `g${item.id}`,
      newParentId: null,
      start: '',
      end: '',
      progress: 92,
      type: VxeGanttTaskType.Subview
    }
    // 计划
    const planRow: DoubleRowVO = {
      ...item,
      newTitle: `计划：${item.title}`,
      flag: 1,
      newId: `p${item.id}`,
      newParentId: `g${item.id}`,
      start: item.planStartDate,
      end: item.planEndDate,
      progress: item.planProgress
    }
    // 实际
    const actualRow: DoubleRowVO = {
      ...item,
      newTitle: `实际：${item.title}`,
      flag: 2,
      newId: `a${item.id}`,
      newParentId: `g${item.id}`,
      start: item.actualStartDate,
      end: item.actualEndDate,
      progress: item.actualProgress
    }
    multiRest.push(groupRow, planRow, actualRow)
  })
  return multiRest
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<DoubleRowVO>, 'treeConfig'> = {
      border: true,
      height: 500,
      columnConfig: {
        resizable: true
      },
      treeConfig: {
        transform: true,
        rowField: 'newId',
        parentField: 'newParentId',
        showIcon: false
      },
      taskConfig: {
        titleField: 'newTitle',
        startField: 'start',
        endField: 'end',
        progressField: 'progress',
        typeField: 'type'
      },
      taskBarSubviewConfig: {
        showOverview: true,
        barStyle ({ row }) {
          if (row.flag === 1) {
            return {
              style: {
                top: '-12px'
              }
            }
          }
          if (row.flag === 2) {
            return {
              style: {
                top: '12px'
              }
            }
          }
        }
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle ({ row }) {
          return {
            round: true,
            bgColor: row.flag === 1 ? '#40d9ef' : (row.flag === 2 ? '#31d231' : ''),
            completedBgColor: row.flag === 1 ? '#409eff' : (row.flag === 2 ? '#14ae14' : '')
          }
        }
      },
      taskViewConfig: {
        tableStyle: {
          width: 400
        },
        viewStyle: {
          border: 'inner'
        }
      },
      columns: [
        { field: 'newTitle', title: '任务名称', minWidth: 160, treeNode: true },
        { field: 'planStartDate', title: '计划开始日期', width: 140 },
        { field: 'planEndDate', title: '实际 结束日期', width: 140 },
        { field: 'actualStartDate', title: '计划开始日期', width: 140 },
        { field: 'actualEndDate', title: '实际结束日期', width: 140 }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  mounted () {
    this.loadList()
  },
  methods: {
    loadList () {
      const list: RowVO[] = [
        { id: 10013, title: '采购入库', planStartDate: '2024-03-02', planEndDate: '2024-03-06', actualStartDate: '2024-03-06', actualEndDate: '2024-03-10', planProgress: 90, actualProgress: 80 },
        { id: 10014, title: '销售发货', planStartDate: '2024-03-04', planEndDate: '2024-03-07', actualStartDate: '2024-03-05', actualEndDate: '2024-03-10', planProgress: 90, actualProgress: 80 },
        { id: 10015, title: '成本归集', planStartDate: '2024-03-09', planEndDate: '2024-03-12', actualStartDate: '2024-03-10', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80 },
        { id: 10016, title: '预算编制', planStartDate: '2024-03-05', planEndDate: '2024-03-15', actualStartDate: '2024-03-14', actualEndDate: '2024-03-16', planProgress: 90, actualProgress: 80 },
        { id: 10017, title: '供应商评估', planStartDate: '2024-03-09', planEndDate: '2024-03-21', actualStartDate: '2024-03-11', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80 },
        { id: 10018, title: '订单变更', planStartDate: '2024-03-11', planEndDate: '2024-03-14', actualStartDate: '2024-03-12', actualEndDate: '2024-03-17', planProgress: 90, actualProgress: 80 },
        { id: 10019, title: '盘点差异处理', planStartDate: '2024-03-07', planEndDate: '2024-03-17', actualStartDate: '2024-03-09', actualEndDate: '2024-03-20', planProgress: 90, actualProgress: 80 }
      ]
      const multiRest = handleMultiTask(list)
      this.ganttOptions.data = multiRest
    }
  }
})
</script>
