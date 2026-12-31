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
  parentId: number | null
  title: string
  planStartDate: string
  planEndDate: string
  planProgress: number
  actualStartDate: string
  actualEndDate: string
  actualProgress: number
  hasChild?: boolean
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
    if (item.hasChild) {
      const groupRow: DoubleRowVO = {
        ...item,
        newTitle: `${item.title}`,
        flag: 3,
        newId: `g${item.id}`,
        newParentId: `g${item.parentId}`,
        start: item.planStartDate,
        end: item.planEndDate,
        progress: 90,
        type: ''
      }
      multiRest.push(groupRow)
    } else {
      const groupRow: DoubleRowVO = {
        ...item,
        newTitle: `${item.title}`,
        flag: 3,
        newId: `g${item.id}`,
        newParentId: `g${item.parentId}`,
        start: '',
        end: '',
        progress: 86,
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
    }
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
        showIcon: true,
        visibleMethod ({ row }) {
          // 如果没有子节点，说明是构造的子视图，不需要限制展开图标
          return !!row.hasChild
        }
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
            bgColor: row.flag === 1 ? '#40d9ef' : (row.flag === 2 ? '#31d231' : '#bbbbbb'),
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
        { id: 10001, parentId: null, title: '采购订单审批', planStartDate: '2024-03-02', planEndDate: '2024-03-14', actualStartDate: '2024-03-03', actualEndDate: '2024-03-14', planProgress: 70, actualProgress: 60, hasChild: true },
        { id: 10002, parentId: 10001, title: '采购订单审批.1', planStartDate: '2024-03-02', planEndDate: '2024-03-05', actualStartDate: '2024-03-03', actualEndDate: '2024-03-06', planProgress: 80, actualProgress: 70, hasChild: true },
        { id: 10003, parentId: 10002, title: '采购订单审批.1.1', planStartDate: '2024-03-04', planEndDate: '2024-03-05', actualStartDate: '2024-03-05', actualEndDate: '2024-03-06', planProgress: 90, actualProgress: 80 },
        { id: 10004, parentId: 10002, title: '采购订单审批.1.2', planStartDate: '2024-03-02', planEndDate: '2024-03-03', actualStartDate: '2024-03-03', actualEndDate: '2024-03-04', planProgress: 90, actualProgress: 80 },
        { id: 10005, parentId: 10001, title: '采购订单审批.2', planStartDate: '2024-03-06', planEndDate: '2024-03-11', actualStartDate: '2024-03-06', actualEndDate: '2024-03-12', planProgress: 80, actualProgress: 70 },
        { id: 10006, parentId: 10001, title: '采购订单审批.3', planStartDate: '2024-03-08', planEndDate: '2024-03-09', actualStartDate: '2024-03-09', actualEndDate: '2024-03-10', planProgress: 90, actualProgress: 80 },
        { id: 10007, parentId: 10001, title: '采购订单审批.4', planStartDate: '2024-03-06', planEndDate: '2024-03-07', actualStartDate: '2024-03-06', actualEndDate: '2024-03-08', planProgress: 90, actualProgress: 80 },
        { id: 10008, parentId: 10001, title: '采购订单审批.5', planStartDate: '2024-03-10', planEndDate: '2024-03-11', actualStartDate: '2024-03-10', actualEndDate: '2024-03-12', planProgress: 90, actualProgress: 80 },
        { id: 10009, parentId: 10001, title: '采购订单审批.6', planStartDate: '2024-03-12', planEndDate: '2024-03-14', actualStartDate: '2024-03-11', actualEndDate: '2024-03-14', planProgress: 90, actualProgress: 80 },

        { id: 10010, parentId: null, title: '物料需求计划', planStartDate: '2024-03-05', planEndDate: '2024-03-07', actualStartDate: '2024-03-06', actualEndDate: '2024-03-08', planProgress: 90, actualProgress: 80 },

        { id: 10011, parentId: null, title: '供应商报价', planStartDate: '2024-03-07', planEndDate: '2024-03-19', actualStartDate: '2024-03-08', actualEndDate: '2024-03-20', planProgress: 70, actualProgress: 60, hasChild: true },
        { id: 10012, parentId: 10011, title: '供应商报价.1', planStartDate: '2024-03-07', planEndDate: '2024-03-10', actualStartDate: '2024-03-08', actualEndDate: '2024-03-11', planProgress: 80, actualProgress: 70, hasChild: true },
        { id: 10013, parentId: 10012, title: '供应商报价.1.1', planStartDate: '2024-03-08', planEndDate: '2024-03-10', actualStartDate: '2024-03-09', actualEndDate: '2024-03-11', planProgress: 90, actualProgress: 80 },
        { id: 10014, parentId: 10012, title: '供应商报价.1.2', planStartDate: '2024-03-07', planEndDate: '2024-03-08', actualStartDate: '2024-03-08', actualEndDate: '2024-03-09', planProgress: 90, actualProgress: 80 },
        { id: 10015, parentId: 10011, title: '供应商报价.2', planStartDate: '2024-03-12', planEndDate: '2024-03-13', actualStartDate: '2024-03-11', actualEndDate: '2024-03-13', planProgress: 90, actualProgress: 80 },
        { id: 10016, parentId: 10011, title: '供应商报价.3', planStartDate: '2024-03-09', planEndDate: '2024-03-15', actualStartDate: '2024-03-10', actualEndDate: '2024-03-16', planProgress: 80, actualProgress: 70, hasChild: true },
        { id: 10017, parentId: 10016, title: '供应商报价.3.1', planStartDate: '2024-03-09', planEndDate: '2024-03-11', actualStartDate: '2024-03-10', actualEndDate: '2024-03-12', planProgress: 90, actualProgress: 80 },
        { id: 10018, parentId: 10016, title: '供应商报价.3.2', planStartDate: '2024-03-14', planEndDate: '2024-03-15', actualStartDate: '2024-03-13', actualEndDate: '2024-03-16', planProgress: 90, actualProgress: 80 },
        { id: 10019, parentId: 10016, title: '供应商报价.3.3', planStartDate: '2024-03-12', planEndDate: '2024-03-13', actualStartDate: '2024-03-14', actualEndDate: '2024-03-15', planProgress: 90, actualProgress: 80 },
        { id: 10020, parentId: 10011, title: '供应商报价.4', planStartDate: '2024-03-16', planEndDate: '2024-03-19', actualStartDate: '2024-03-17', actualEndDate: '2024-03-20', planProgress: 80, actualProgress: 70 },
        { id: 10021, parentId: 10011, title: '供应商报价.5', planStartDate: '2024-03-16', planEndDate: '2024-03-17', actualStartDate: '2024-03-17', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80 },
        { id: 10022, parentId: 10011, title: '供应商报价.6', planStartDate: '2024-03-18', planEndDate: '2024-03-19', actualStartDate: '2024-03-18', actualEndDate: '2024-03-20', planProgress: 90, actualProgress: 80 },

        { id: 10023, parentId: null, title: '库存盘点', planStartDate: '2024-03-31', planEndDate: '2024-04-09', actualStartDate: '2024-04-01', actualEndDate: '2024-04-10', planProgress: 70, actualProgress: 60, hasChild: true },
        { id: 10024, parentId: 10023, title: '库存盘点.1', planStartDate: '2024-04-03', planEndDate: '2024-04-04', actualStartDate: '2024-04-04', actualEndDate: '2024-04-05', planProgress: 90, actualProgress: 80 },
        { id: 10025, parentId: 10023, title: '库存盘点.2', planStartDate: '2024-04-01', planEndDate: '2024-04-05', actualStartDate: '2024-04-02', actualEndDate: '2024-04-06', planProgress: 80, actualProgress: 70, hasChild: true },
        { id: 10026, parentId: 10025, title: '库存盘点.2.1', planStartDate: '2024-04-01', planEndDate: '2024-04-02', actualStartDate: '2024-04-02', actualEndDate: '2024-04-03', planProgress: 90, actualProgress: 80 },
        { id: 10027, parentId: 10025, title: '库存盘点.2.2', planStartDate: '2024-04-04', planEndDate: '2024-04-05', actualStartDate: '2024-04-03', actualEndDate: '2024-04-06', planProgress: 90, actualProgress: 80 },
        { id: 10028, parentId: 10023, title: '库存盘点.3', planStartDate: '2024-04-05', planEndDate: '2024-04-07', actualStartDate: '2024-04-06', actualEndDate: '2024-04-08', planProgress: 80, actualProgress: 70 },
        { id: 10029, parentId: 10023, title: '库存盘点.4', planStartDate: '2024-03-31', planEndDate: '2024-04-01', actualStartDate: '2024-04-01', actualEndDate: '2024-04-02', planProgress: 90, actualProgress: 80 },
        { id: 10030, parentId: 10023, title: '库存盘点.5', planStartDate: '2024-04-08', planEndDate: '2024-04-09', actualStartDate: '2024-04-07', actualEndDate: '2024-04-10', planProgress: 90, actualProgress: 80 }
      ]
      const multiRest = handleMultiTask(list)
      this.ganttOptions.data = multiRest
    }
  }
})
</script>
