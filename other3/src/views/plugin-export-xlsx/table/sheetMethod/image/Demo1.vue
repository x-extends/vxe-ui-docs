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
      async sheetMethod (params) {
        const { worksheet, workbook } = params
        // 加载图片
        const buffer1 = await fetch('https://vxeui.com/logo.png').then(res => res.arrayBuffer())
        const imageId1 = workbook.addImage({
          buffer: buffer1,
          extension: 'png'
        })
        worksheet.eachRow((excelRow, rowIndex) => {
          if (rowIndex > 2) {
            // 设置行高
            excelRow.height = 60
            excelRow.eachCell((excelCell, columnIndex) => {
              if (columnIndex === 2) {
                // 将图片添加到单元格
                worksheet.addImage(imageId1, {
                  tl: { col: columnIndex - 1, row: rowIndex - 1 },
                  ext: { width: 40, height: 40 }
                })
              }
            })
          }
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
