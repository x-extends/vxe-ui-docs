<template>
  <div>
    <vxe-switch v-model="ganttOptions.treeConfig.showIcon"></vxe-switch>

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

interface MultiRowVO extends RowVO {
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
  const multiRest: MultiRowVO[] = []
  list.forEach((item) => {
    if (item.hasChild) {
      const groupRow: MultiRowVO = {
        ...item,
        newTitle: `${item.title}`,
        flag: 3,
        newId: `g${item.id}`,
        newParentId: item.parentId ? `g${item.parentId}` : null,
        start: '',
        end: '',
        progress: 72,
        type: VxeGanttTaskType.Subview
      }
      multiRest.push(groupRow)
    } else {
      // 计划
      const planRow: MultiRowVO = {
        ...item,
        newTitle: `计划：${item.title}`,
        flag: 1,
        newId: `p${item.id}`,
        newParentId: item.parentId ? `g${item.parentId}` : null,
        start: item.planStartDate,
        end: item.planEndDate,
        progress: item.planProgress
      }
      // 实际
      const actualRow: MultiRowVO = {
        ...item,
        newTitle: `实际：${item.title}`,
        flag: 2,
        newId: `a${item.id}`,
        newParentId: item.parentId ? `g${item.parentId}` : null,
        start: item.actualStartDate,
        end: item.actualEndDate,
        progress: item.actualProgress
      }
      multiRest.push(planRow, actualRow)
    }
  })
  return multiRest
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<MultiRowVO>, 'treeConfig'> = {
      border: true,
      height: 500,
      columnConfig: {
        resizable: true
      },
      treeConfig: {
        transform: true,
        rowField: 'newId',
        parentField: 'newParentId',
        showIcon: true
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
        { id: 10001, parentId: null, title: '采购订单审批', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10002, parentId: 10001, title: '物料需求计划', planStartDate: '2024-02-27', planEndDate: '2024-03-03', actualStartDate: '2024-03-01', actualEndDate: '2024-03-02', planProgress: 90, actualProgress: 80 },
        { id: 10003, parentId: null, title: '供应商报价', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10004, parentId: 10003, title: '库存盘点', planStartDate: '2024-03-01', planEndDate: '2024-03-02', actualStartDate: '2024-03-03', actualEndDate: '2024-03-04', planProgress: 90, actualProgress: 80 },
        { id: 10005, parentId: 10003, title: '生产工单排程', planStartDate: '2024-03-03', planEndDate: '2024-03-05', actualStartDate: '2024-03-04', actualEndDate: '2024-03-07', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10006, parentId: 10003, title: '销售订单评审', planStartDate: '2024-03-19', planEndDate: '2024-03-22', actualStartDate: '2024-03-17', actualEndDate: '2024-03-20', planProgress: 90, actualProgress: 80 },
        { id: 10007, parentId: 10005, title: '应收账款对账', planStartDate: '2024-03-17', planEndDate: '2024-03-20', actualStartDate: '2024-03-19', actualEndDate: '2024-03-22', planProgress: 90, actualProgress: 80 },
        { id: 10008, parentId: null, title: '财务月结', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10009, parentId: 10008, title: '入库检验', planStartDate: '2024-03-02', planEndDate: '2024-03-03', actualStartDate: '2024-03-02', actualEndDate: '2024-03-03', planProgress: 90, actualProgress: 80 },
        { id: 10010, parentId: 10008, title: '出库复核', planStartDate: '2024-03-05', planEndDate: '2024-03-07', actualStartDate: '2024-03-05', actualEndDate: '2024-03-09', planProgress: 90, actualProgress: 80 },
        { id: 10011, parentId: 10008, title: '生产领料', planStartDate: '2024-03-08', planEndDate: '2024-03-11', actualStartDate: '2024-03-11', actualEndDate: '2024-03-15', planProgress: 90, actualProgress: 80 },
        { id: 10012, parentId: null, title: '质量抽检', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10013, parentId: 10012, title: '采购入库', planStartDate: '2024-03-04', planEndDate: '2024-03-05', actualStartDate: '2024-03-06', actualEndDate: '2024-03-08', planProgress: 90, actualProgress: 80 },
        { id: 10014, parentId: 10012, title: '销售发货', planStartDate: '2024-03-06', planEndDate: '2024-03-07', actualStartDate: '2024-03-03', actualEndDate: '2024-03-05', planProgress: 90, actualProgress: 80 },
        { id: 10015, parentId: 10012, title: '成本归集', planStartDate: '2024-03-09', planEndDate: '2024-03-12', actualStartDate: '2024-03-10', actualEndDate: '2024-03-11', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10016, parentId: 10012, title: '预算编制', planStartDate: '2024-03-13', planEndDate: '2024-03-15', actualStartDate: '2024-03-17', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10017, parentId: 10012, title: '供应商评估', planStartDate: '2024-03-17', planEndDate: '2024-03-21', actualStartDate: '2024-03-18', actualEndDate: '2024-03-19', planProgress: 90, actualProgress: 80 },
        { id: 10018, parentId: null, title: '订单变更', planStartDate: '2024-03-11', planEndDate: '2024-03-12', actualStartDate: '2024-03-12', actualEndDate: '2024-03-15', planProgress: 90, actualProgress: 80 },
        { id: 10019, parentId: null, title: '盘点差异处理', planStartDate: '2024-03-15', planEndDate: '2024-03-17', actualStartDate: '2024-03-17', actualEndDate: '2024-03-20', planProgress: 90, actualProgress: 80 },
        { id: 10020, parentId: null, title: '月末结账', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10021, parentId: 10020, title: '采购订单审批', planStartDate: '2024-03-18', planEndDate: '2024-03-21', actualStartDate: '2024-03-19', actualEndDate: '2024-03-21', planProgress: 90, actualProgress: 80 },
        { id: 10022, parentId: 10020, title: '物料需求计划', planStartDate: '2024-03-23', planEndDate: '2024-03-25', actualStartDate: '2024-03-23', actualEndDate: '2024-03-25', planProgress: 90, actualProgress: 80 },
        { id: 10023, parentId: 10020, title: '供应商报价', planStartDate: '2024-03-27', planEndDate: '2024-04-02', actualStartDate: '2024-03-27', actualEndDate: '2024-03-28', planProgress: 90, actualProgress: 80 },
        { id: 10024, parentId: 10020, title: '库存盘点', planStartDate: '2024-04-04', planEndDate: '2024-04-06', actualStartDate: '2024-04-02', actualEndDate: '2024-04-05', planProgress: 90, actualProgress: 80 },
        { id: 10025, parentId: 10020, title: '生产工单排程', planStartDate: '2024-04-07', planEndDate: '2024-04-11', actualStartDate: '2024-04-08', actualEndDate: '2024-04-13', planProgress: 90, actualProgress: 80 },
        { id: 10026, parentId: null, title: '销售订单评审', planStartDate: '2024-04-05', planEndDate: '2024-04-08', actualStartDate: '2024-04-07', actualEndDate: '2024-04-10', planProgress: 90, actualProgress: 80 },
        { id: 10027, parentId: null, title: '应收账款对账', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10028, parentId: 10027, title: '财务月结', planStartDate: '2024-03-10', planEndDate: '2024-03-13', actualStartDate: '2024-03-13', actualEndDate: '2024-03-14', planProgress: 90, actualProgress: 80 },
        { id: 10029, parentId: 10027, title: '入库检验', planStartDate: '2024-03-14', planEndDate: '2024-03-18', actualStartDate: '2024-03-16', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80 },
        { id: 10030, parentId: 10027, title: '出库复核', planStartDate: '2024-03-19', planEndDate: '2024-03-25', actualStartDate: '2024-03-20', actualEndDate: '2024-03-26', planProgress: 90, actualProgress: 80 },
        { id: 10031, parentId: null, title: '生产领料', planStartDate: '2024-03-22', planEndDate: '2024-03-24', actualStartDate: '2024-03-19', actualEndDate: '2024-03-20', planProgress: 90, actualProgress: 80 },
        { id: 10032, parentId: null, title: '质量抽检', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10033, parentId: 10032, title: '采购入库', planStartDate: '2024-03-09', planEndDate: '2024-03-14', actualStartDate: '2024-03-11', actualEndDate: '2024-03-15', planProgress: 90, actualProgress: 80 },
        { id: 10034, parentId: 10032, title: '销售发货', planStartDate: '2024-03-15', planEndDate: '2024-03-21', actualStartDate: '2024-03-16', actualEndDate: '2024-03-19', planProgress: 90, actualProgress: 80 },
        { id: 10035, parentId: 10015, title: '成本归集', planStartDate: '2024-03-16', planEndDate: '2024-03-18', actualStartDate: '2024-03-17', actualEndDate: '2024-03-19', planProgress: 90, actualProgress: 80 },
        { id: 10036, parentId: 10015, title: '预算编制', planStartDate: '2024-03-12', planEndDate: '2024-03-14', actualStartDate: '2024-03-13', actualEndDate: '2024-03-15', planProgress: 90, actualProgress: 80 },
        { id: 10037, parentId: 10016, title: '供应商评估', planStartDate: '2024-03-19', planEndDate: '2024-03-22', actualStartDate: '2024-03-21', actualEndDate: '2024-03-23', planProgress: 90, actualProgress: 80 },
        { id: 10038, parentId: 10016, title: '订单变更', planStartDate: '2024-03-23', planEndDate: '2024-03-25', actualStartDate: '2024-03-24', actualEndDate: '2024-03-27', planProgress: 90, actualProgress: 80 }
      ]
      const multiRest = handleMultiTask(list)
      this.ganttOptions.data = multiRest
    }
  }
})
</script>
