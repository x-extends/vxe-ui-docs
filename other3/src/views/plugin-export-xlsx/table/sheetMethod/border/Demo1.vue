<template>
  <div>
    <vxe-button @click="exportEvent">点击导出</vxe-button>
    <vxe-table
      border
      show-footer
      ref="tableRef"
      :data="tableData"
      :export-config="exportConfig"
      :footer-data="footerData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-colgroup title="商品信息">
        <vxe-column field="name" title="商品名称"></vxe-column>
        <vxe-column field="role" title="商品分类"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="sex" title="销售渠道"></vxe-column>
      <vxe-column field="no1" title="订单编号"></vxe-column>
      <vxe-column field="no2" title="订单编号（文本）" cell-type="string"></vxe-column>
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
  no1: string
  no2: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', no1: '028', no2: '028' },
      { id: 10002, name: '机械键盘', role: '家电', sex: '线下', no1: '220', no2: '220' },
      { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', no1: '003200', no2: '003200' },
      { id: 10004, name: '智能手表', role: '家居', sex: '线下', no1: '02040', no2: '02040' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', name: '共 4 款', no1: '356' }
    ]

    const exportConfig: VxeTablePropTypes.ExportConfig = {
      sheetMethod (params) {
        const { worksheet } = params
        worksheet.eachRow(excelRow => {
          excelRow.eachCell(excelCell => {
            // 设置单元格边框
            excelCell.border = {
              top: {
                style: 'thin',
                color: {
                  argb: 'ff0000'
                }
              },
              left: {
                style: 'thin',
                color: {
                  argb: 'ff0000'
                }
              },
              bottom: {
                style: 'thin',
                color: {
                  argb: 'ff0000'
                }
              },
              right: {
                style: 'thin',
                color: {
                  argb: 'ff0000'
                }
              }
            }
          })
        })
      }
    }

    return {
      tableData,
      footerData,
      exportConfig
    }
  },
  methods: {
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.exportData({
          type: 'xlsx'
        })
      }
    }
  }
})
</script>
