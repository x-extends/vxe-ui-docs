<template>
  <div>
    <vxe-button status="primary" @click="exportEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-table
      border
      ref="tableRef"
      :export-config="exportConfig"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-colgroup title="商品信息">
        <vxe-column field="name" title="商品名称"></vxe-column>
      <vxe-column field="sex" title="销售渠道" :cell-render="sexCellRender"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="describe" title="商品详情" :export-method="describeExportMethod">
        <template #default="{ row }">
          <div>商品编号：{{ row.no1 }}</div>
          <div>商品分类：{{ row.role }}</div>
          <div>库存数量：{{ row.age }}</div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  no1: string
  no2: string
  describe: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', age: 28, no1: '028', no2: '028', describe: '' },
      { id: 10002, name: '机械键盘', role: '家电', sex: '0', age: 36, no1: '220', no2: '220', describe: '' },
      { id: 10003, name: '4K 显示器', role: '食品', sex: '1', age: 44, no1: '003200', no2: '003200', describe: '' },
      { id: 10004, name: '智能手表', role: '家居', sex: '0', age: 38, no1: '02040', no2: '02040', describe: '' }
    ]

    const exportConfig: VxeTablePropTypes.ExportConfig = {
      async sheetMethod (params) {
        const { worksheet } = params
        worksheet.eachRow((excelRow, i) => {
          // 设置行高
          if (i > 2) {
            excelRow.height = 80
          }
        })
      }
    }

    const sexCellRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatSelect',
      options: [
        { label: '线下', value: '0' },
        { label: '线上', value: '1' }
      ]
    }

    return {
      tableData,
      exportConfig,
      sexCellRender
    }
  },
  methods: {
    describeExportMethod ({ row }) {
      return `自定义商品编号：${row.no1}\n自定义商品分类：${row.role}\n自定义库存数量：${row.age}`
    },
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
