<template>
  <div>
    <vxe-button @click="setPendingEvent">设置第2行尾标记状态</vxe-button>
    <vxe-button status="primary" @click="saveEvent">保存</vxe-button>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
  responsibleBy: string
}

// 模拟接口
const findList = () => {
  return new Promise<RowVO[]>(resolve => {
    setTimeout(() => {
      const list = [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 96, responsibleBy: '项目经理' },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 84, responsibleBy: '前端工程师' },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 100, responsibleBy: '后端工程师' },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76, responsibleBy: '测试工程师' },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 73, responsibleBy: '项目经理' },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 96, responsibleBy: '前端工程师' },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 82, responsibleBy: '后端工程师' },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 92, responsibleBy: '测试工程师' },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 94, responsibleBy: '项目经理' },
        { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 73, responsibleBy: '前端工程师' }
      ]
      resolve(list)
    }, 100)
  })
}

// 模拟接口
const saveApi = (pendingRecords: RowVO[]) => {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(`已删除 ${pendingRecords.length} 行`, pendingRecords)
      resolve()
    }, 150)
  })
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 400,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      proxyConfig: {
        ajax: {
          query: () => {
            return findList()
          },
          save: ({ body }) => {
            // 接收 Promise<any>
            return saveApi(body.pendingRecords)
          }
        }
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度', width: 100 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    setPendingEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const data = $gantt.getData()
        $gantt.setPendingRow(data[1], true)
      }
    },
    saveEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('save')
      }
    }
  }
})
</script>
