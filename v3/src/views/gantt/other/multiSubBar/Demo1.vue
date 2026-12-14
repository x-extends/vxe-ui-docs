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
        progress: 96,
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
      height: 800,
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
        { id: 10001, parentId: null, title: '任务1', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10005, parentId: 10001, title: '任务5', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10013, parentId: 10005, title: '任务13', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10029, parentId: 10013, title: '任务29', planStartDate: '2024-03-04', planEndDate: '2024-03-06', actualStartDate: '2024-03-03', actualEndDate: '2024-03-06', planProgress: 90, actualProgress: 80 },
        { id: 10030, parentId: 10013, title: '任务30', planStartDate: '2024-03-09', planEndDate: '2024-03-11', actualStartDate: '2024-03-10', actualEndDate: '2024-03-12', planProgress: 90, actualProgress: 80 },
        { id: 10014, parentId: 10005, title: '任务14', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10031, parentId: 10014, title: '任务31', planStartDate: '2024-03-02', planEndDate: '2024-03-04', actualStartDate: '2024-03-01', actualEndDate: '2024-03-03', planProgress: 90, actualProgress: 80 },
        { id: 10032, parentId: 10014, title: '任务32', planStartDate: '2024-03-07', planEndDate: '2024-03-08', actualStartDate: '2024-03-08', actualEndDate: '2024-03-09', planProgress: 90, actualProgress: 80 },
        { id: 10006, parentId: 10001, title: '任务6', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10015, parentId: 10006, title: '任务15', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10033, parentId: 10015, title: '任务33', planStartDate: '2024-03-05', planEndDate: '2024-03-07', actualStartDate: '2024-03-06', actualEndDate: '2024-03-08', planProgress: 90, actualProgress: 80 },
        { id: 10034, parentId: 10015, title: '任务34', planStartDate: '2024-03-12', planEndDate: '2024-03-13', actualStartDate: '2024-03-11', actualEndDate: '2024-03-14', planProgress: 90, actualProgress: 80 },
        { id: 10016, parentId: 10006, title: '任务16', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10035, parentId: 10016, title: '任务35', planStartDate: '2024-03-08', planEndDate: '2024-03-10', actualStartDate: '2024-03-07', actualEndDate: '2024-03-09', planProgress: 90, actualProgress: 80 },
        { id: 10036, parentId: 10016, title: '任务36', planStartDate: '2024-03-14', planEndDate: '2024-03-16', actualStartDate: '2024-03-15', actualEndDate: '2024-03-17', planProgress: 90, actualProgress: 80 },

        { id: 10002, parentId: null, title: '任务2', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10007, parentId: 10002, title: '任务7', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10017, parentId: 10007, title: '任务17', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10037, parentId: 10017, title: '任务37', planStartDate: '2024-03-03', planEndDate: '2024-03-05', actualStartDate: '2024-03-04', actualEndDate: '2024-03-06', planProgress: 90, actualProgress: 80 },
        { id: 10038, parentId: 10017, title: '任务38', planStartDate: '2024-03-10', planEndDate: '2024-03-12', actualStartDate: '2024-03-09', actualEndDate: '2024-03-11', planProgress: 90, actualProgress: 80 },
        { id: 10018, parentId: 10007, title: '任务18', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10039, parentId: 10018, title: '任务39', planStartDate: '2024-03-06', planEndDate: '2024-03-08', actualStartDate: '2024-03-05', actualEndDate: '2024-03-07', planProgress: 90, actualProgress: 80 },
        { id: 10040, parentId: 10018, title: '任务40', planStartDate: '2024-03-13', planEndDate: '2024-03-15', actualStartDate: '2024-03-14', actualEndDate: '2024-03-16', planProgress: 90, actualProgress: 80 },
        { id: 10008, parentId: 10002, title: '任务8', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10019, parentId: 10008, title: '任务19', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10041, parentId: 10019, title: '任务41', planStartDate: '2024-03-01', planEndDate: '2024-03-03', actualStartDate: '2024-03-02', actualEndDate: '2024-03-04', planProgress: 90, actualProgress: 80 },
        { id: 10042, parentId: 10019, title: '任务42', planStartDate: '2024-03-08', planEndDate: '2024-03-09', actualStartDate: '2024-03-07', actualEndDate: '2024-03-10', planProgress: 90, actualProgress: 80 },
        { id: 10020, parentId: 10008, title: '任务20', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10043, parentId: 10020, title: '任务43', planStartDate: '2024-03-11', planEndDate: '2024-03-13', actualStartDate: '2024-03-12', actualEndDate: '2024-03-14', planProgress: 90, actualProgress: 80 },
        { id: 10044, parentId: 10020, title: '任务44', planStartDate: '2024-03-16', planEndDate: '2024-03-18', actualStartDate: '2024-03-15', actualEndDate: '2024-03-17', planProgress: 90, actualProgress: 80 },

        { id: 10003, parentId: null, title: '任务3', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10009, parentId: 10003, title: '任务9', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10021, parentId: 10009, title: '任务21', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10045, parentId: 10021, title: '任务45', planStartDate: '2024-03-02', planEndDate: '2024-03-04', actualStartDate: '2024-03-03', actualEndDate: '2024-03-05', planProgress: 90, actualProgress: 80 },
        { id: 10046, parentId: 10021, title: '任务46', planStartDate: '2024-03-09', planEndDate: '2024-03-10', actualStartDate: '2024-03-08', actualEndDate: '2024-03-11', planProgress: 90, actualProgress: 80 },
        { id: 10022, parentId: 10009, title: '任务22', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10047, parentId: 10022, title: '任务47', planStartDate: '2024-03-07', planEndDate: '2024-03-09', actualStartDate: '2024-03-06', actualEndDate: '2024-03-08', planProgress: 90, actualProgress: 80 },
        { id: 10048, parentId: 10022, title: '任务48', planStartDate: '2024-03-15', planEndDate: '2024-03-17', actualStartDate: '2024-03-16', actualEndDate: '2024-03-18', planProgress: 90, actualProgress: 80 },
        { id: 10010, parentId: 10003, title: '任务10', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10023, parentId: 10010, title: '任务23', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10049, parentId: 10023, title: '任务49', planStartDate: '2024-03-25', planEndDate: '2024-03-27', actualStartDate: '2024-03-24', actualEndDate: '2024-03-27', planProgress: 90, actualProgress: 80 },
        { id: 10050, parentId: 10023, title: '任务50', planStartDate: '2024-04-01', planEndDate: '2024-04-03', actualStartDate: '2024-04-02', actualEndDate: '2024-04-04', planProgress: 90, actualProgress: 80 },
        { id: 10024, parentId: 10010, title: '任务24', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10051, parentId: 10024, title: '任务51', planStartDate: '2024-03-28', planEndDate: '2024-03-30', actualStartDate: '2024-03-29', actualEndDate: '2024-03-31', planProgress: 90, actualProgress: 80 },
        { id: 10052, parentId: 10024, title: '任务52', planStartDate: '2024-04-05', planEndDate: '2024-04-07', actualStartDate: '2024-04-04', actualEndDate: '2024-04-06', planProgress: 90, actualProgress: 80 },

        { id: 10004, parentId: null, title: '任务4', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10011, parentId: 10004, title: '任务11', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10025, parentId: 10011, title: '任务25', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10053, parentId: 10025, title: '任务53', planStartDate: '2024-03-22', planEndDate: '2024-03-24', actualStartDate: '2024-03-23', actualEndDate: '2024-03-25', planProgress: 90, actualProgress: 80 },
        { id: 10054, parentId: 10025, title: '任务54', planStartDate: '2024-03-29', planEndDate: '2024-03-31', actualStartDate: '2024-03-28', actualEndDate: '2024-03-30', planProgress: 90, actualProgress: 80 },
        { id: 10026, parentId: 10011, title: '任务26', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10055, parentId: 10026, title: '任务55', planStartDate: '2024-04-02', planEndDate: '2024-04-04', actualStartDate: '2024-04-03', actualEndDate: '2024-04-05', planProgress: 90, actualProgress: 80 },
        { id: 10056, parentId: 10026, title: '任务56', planStartDate: '2024-04-08', planEndDate: '2024-04-10', actualStartDate: '2024-04-07', actualEndDate: '2024-04-09', planProgress: 90, actualProgress: 80 },
        { id: 10012, parentId: 10004, title: '任务12', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10027, parentId: 10012, title: '任务27', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10057, parentId: 10027, title: '任务57', planStartDate: '2024-03-26', planEndDate: '2024-03-28', actualStartDate: '2024-03-25', actualEndDate: '2024-03-27', planProgress: 90, actualProgress: 80 },
        { id: 10058, parentId: 10027, title: '任务58', planStartDate: '2024-04-03', planEndDate: '2024-04-05', actualStartDate: '2024-04-04', actualEndDate: '2024-04-06', planProgress: 90, actualProgress: 80 },
        { id: 10028, parentId: 10012, title: '任务28', planStartDate: '', planEndDate: '', actualStartDate: '', actualEndDate: '', planProgress: 90, actualProgress: 80, hasChild: true },
        { id: 10059, parentId: 10028, title: '任务59', planStartDate: '2024-03-30', planEndDate: '2024-04-01', actualStartDate: '2024-03-31', actualEndDate: '2024-04-02', planProgress: 90, actualProgress: 80 },
        { id: 10060, parentId: 10028, title: '任务60', planStartDate: '2024-04-09', planEndDate: '2024-04-11', actualStartDate: '2024-04-10', actualEndDate: '2024-04-12', planProgress: 90, actualProgress: 80 }
      ]
      const multiRest = handleMultiTask(list)
      this.ganttOptions.data = multiRest
    }
  }
})
</script>
