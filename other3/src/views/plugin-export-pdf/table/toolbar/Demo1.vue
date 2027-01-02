<template>
  <div>
    <vxe-toolbar ref="toolbarRef" export></vxe-toolbar>
    <vxe-table
      border
      ref="tableRef"
      :export-config="{type: 'pdf'}"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="商品名称"></vxe-column>
      <vxe-column field="sex" title="销售渠道"></vxe-column>
      <vxe-column field="age" title="库存数量"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeToolbarInstance, VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', age: 28, address: '浙江杭州' },
      { id: 10002, name: '机械键盘', role: '服饰', sex: '线下', age: 22, address: '广东广州' },
      { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', age: 32, address: '上海' },
      { id: 10004, name: '智能手表', role: '家居', sex: '线下', age: 24, address: '上海' }
    ]

    return {
      tableData
    }
  },
  mounted () {
    const $table = this.$refs.tableRef as VxeTableInstance
    const $toolbar = this.$refs.toolbarRef as VxeToolbarInstance
    if ($table && $toolbar) {
      $table.connect($toolbar)
    }
  }
})
</script>
