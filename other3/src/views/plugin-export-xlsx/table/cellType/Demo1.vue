<template>
  <div>
    <vxe-button @click="exportEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-table
      ref="tableRef"
      border
      height="500"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="商品名称"></vxe-column>
      <vxe-column field="num1" title="自动类型（数值）"></vxe-column>
      <vxe-column field="num2" title="转字符串（数值）" cell-type="string"></vxe-column>
      <vxe-column field="date1" title="上架日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001', num1: '00123655', num2: '00123655', date1: '2025-01-01 12:30:20', date2: '2025-01-01 12:30:20' },
      { id: 10002, name: '机械键盘', nickname: 'SKU-10002', num1: '3658000', num2: '3658000', date1: '2025-01-05 08:30:30', date2: '2025-01-05 08:30:30' },
      { id: 10003, name: '4K 显示器', nickname: 'SKU-10003', num1: '1000000', num2: '1000000', date1: '2025-01-01 10:30:20', date2: '2025-01-01 10:30:20' },
      { id: 10004, name: '智能手表', nickname: 'SKU-10004', num1: '009999.685', num2: '009999.685', date1: '2025-01-04 09:30:30', date2: '2025-01-04 09:30:30' }
    ]
    return {
      tableData
    }
  },
  methods: {
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.exportData({
          type: 'xlsx'
        })
      }
    }
  }
})
</script>
