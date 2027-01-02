<template>
  <div>
    <vxe-button @click="openEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  num1: string
  num2: string
  date1: string
  date2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '商品名称' },
        { field: 'num1', title: '自动类型（数值）' },
        { field: 'num2', title: '转字符串（数值）', cellType: 'string' },
        { field: 'date1', title: '上架日期' }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001', num1: '00123655', num2: '00123655', date1: '2025-01-01 12:30:20', date2: '2025-01-01 12:30:20' },
        { id: 10002, name: '机械键盘', nickname: 'SKU-10002', num1: '3658000', num2: '3658000', date1: '2025-01-05 08:30:30', date2: '2025-01-05 08:30:30' },
        { id: 10003, name: '4K 显示器', nickname: 'SKU-10003', num1: '1000000', num2: '1000000', date1: '2025-01-01 10:30:20', date2: '2025-01-01 10:30:20' },
        { id: 10004, name: '智能手表', nickname: 'SKU-10004', num1: '009999.685', num2: '009999.685', date1: '2025-01-04 09:30:30', date2: '2025-01-04 09:30:30' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    openEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.exportData({
          type: 'xlsx'
        })
      }
    }
  }
})
</script>
