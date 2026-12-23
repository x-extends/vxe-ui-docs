<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #header-tooltip="{ column }">
        <div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
          <div style="color: red;">自定义表头：{{ column.title }}</div>
        </div>
      </template>
      <template #tooltip="{ row, column }">
        <div style="width: 800px;">
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
          <div style="color: orange;">自定义：{{ row[column.field] }}</div>
          <vxe-link status="primary" href="https://vxeui.com/" target="_blank">点击查看官网</vxe-link>
        </div>
      </template>
      <template #footer-tooltip="{ row, column }">
        <div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
          <div style="color: chartreuse">自定义表尾：{{ row[column.field] }}</div>
        </div>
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
  date: string
  rate: number
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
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
      height: 300,
      showFooter: true,
      useScrollbar: true,
      headerTooltipConfig: {
        maxWidth: 200,
        maxHeight: 100
      },
      tooltipConfig: {
        maxWidth: 400,
        maxHeight: 300
      },
      footerTooltipConfig: {
        maxWidth: 200,
        maxHeight: 100
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'date', title: '日期日期日期日期日期日期日期日期日期', width: 200 },
        { field: 'rate', title: '费率' },
        { field: 'address', title: '地址地址地址地址地址地址地址地址地址地址', width: 200 }
      ],
      data: [
        { name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端', date: '2020-02-14', rate: 5, address: 'address1' },
        { name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '后端', date: '2020-02-22', rate: 2, address: 'address1' },
        { name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端前端前端前端前端前端前端前端', date: '2020-01-01', rate: 0, address: '深圳市深圳市深圳市深圳市深圳市深圳市' },
        { name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师设计师设计师设计师设计师设计师设计师', date: '2020-02-23', rate: 1, address: '上海市上海市上海市上海市上海市上海市' },
        { name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端', date: '2020-01-20', rate: 3, address: '广州市广州市广州市广州市广州市广州市广州市广州市广州市' }
      ],
      footerData: [
        { seq: '合计', date: '2020-02-23', rate: '123456789123456789123456789123456789' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
