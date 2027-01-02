<template>
  <div>
    <vxe-button status="primary" @click="exportEvent">直接导出</vxe-button>
    <vxe-button status="primary" @click="opentEvent">高级导出</vxe-button>
    <vxe-table
      border
      show-footer
      ref="tableRef"
      :export-config="exportConfig"
      :data="tableData"
      :footer-data="footerData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="id" title="ID" width="80" :visible="false"></vxe-column>
      <vxe-colgroup title="商品信息" field="group1">
        <vxe-column field="name" title="商品名称"></vxe-column>
        <vxe-column field="role" title="商品分类"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="sex" title="销售渠道"></vxe-column>
      <vxe-column field="age" title="库存数量" :formatter="ageFormatter" :footer-formatter="ageFooterFormatter"></vxe-column>
      <vxe-column field="no1" title="订单编号"></vxe-column>
      <vxe-column field="no2" title="订单编号（文本）" cell-type="string"></vxe-column>
      <vxe-column field="cardNo1" title="交易流水号"></vxe-column>
      <vxe-column field="cardNo2" title="交易流水号（文本）" cell-type="string"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  no1: string
  no2: string
  cardNo1: string
  cardNo2: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', age: 28, no1: '028', no2: '028', cardNo1: '60001234567', cardNo2: '60001234567' },
      { id: 10002, name: '机械键盘', role: '家电', sex: '线下', age: 36, no1: '220', no2: '220', cardNo1: '50001234567', cardNo2: '50001234567' },
      { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', age: 44, no1: '003200', no2: '003200', cardNo1: '70001234567', cardNo2: '70001234567' },
      { id: 10004, name: '智能手表', role: '家居', sex: '线下', age: 38, no1: '02040', no2: '02040', cardNo1: '10001234567', cardNo2: '10001234567' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', name: '共 4 款', age: '999', no1: 356 }
    ]

    const exportConfig: VxeTablePropTypes.ExportConfig = {
      type: 'xlsx',
      extraFields: ['id']
    }

    return {
      tableData,
      footerData,
      exportConfig
    }
  },
  methods: {
    ageFormatter ({ cellValue }) {
      return `内容：${cellValue}`
    },
    ageFooterFormatter ({ itemValue }) {
      return `尾部：${itemValue}`
    },
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.exportData()
      }
    },
    opentEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.openExport()
      }
    }
  }
})
</script>
