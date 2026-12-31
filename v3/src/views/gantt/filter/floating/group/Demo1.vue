<template>
  <div>
    显示图标按钮：<vxe-switch v-model="filterConfig.showIcon"></vxe-switch>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  date: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
      showIcon: true
    }

    const responsibleFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeSelect',
      props: {
        clearable: true
      },
      options: [
        { label: '开发工程师', value: '开发工程师' },
        { label: '测试工程师', value: '测试工程师' },
        { label: '产品经理', value: '产品经理' },
        { label: '设计师', value: '设计师' }
      ]
    }

    const roleFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeInput'
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskConfig: {
        titleField: 'title'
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
      height: 600,
      filterConfig,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'title', title: '任务名称', filterRender: { name: 'VxeInput', props: { clearable: true } } },
        { field: 'responsibleBy', title: '负责人', filterRender: responsibleFilterRender },
        {
          title: '分组1',
          children: [
          ]
        },
        {
          title: '分组3',
          children: [
            { field: 'responsibleBy', title: '负责人', filterRender: roleFilterRender },
            {
              title: '分组2',
              children: [
                { field: 'date', title: '日期', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } }
              ]
            }
          ]
        }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '2025-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '2025-10-02', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2025-10-05', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', date: '2025-10-14', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', date: '2025-09-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', date: '2025-08-15', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', date: '2025-11-12', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '产品经理', date: '2025-11-27', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '产品经理', date: '2025-10-18', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100010, title: '功能测试', responsibleBy: '开发工程师', date: '2025-10-25', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      filterConfig,
      responsibleFilterRender,
      roleFilterRender
    }
  }
})
</script>
