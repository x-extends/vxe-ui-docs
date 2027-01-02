<template>
  <div>
    <vxe-button @click="exportEvent">点击导出</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  no1: string
  no2: string
}

const gridRef = ref<VxeGridInstance>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  showFooter: true,
  exportConfig: {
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
  },
  columns: [
    { field: 'seq', type: 'seq', width: 70 },
    {
      title: '商品信息',
      children: [
        { field: 'name', title: '商品名称' },
        { field: 'role', title: '商品分类' }
      ]
    },
    { field: 'sex', title: '销售渠道' },
    { field: 'no1', title: '订单编号' },
    { field: 'no2', title: '订单编号（文本）', cellType: 'string' }
  ],
  data: [
    { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', no1: '028', no2: '028' },
    { id: 10002, name: '机械键盘', role: '家电', sex: '线下', no1: '220', no2: '220' },
    { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', no1: '003200', no2: '003200' },
    { id: 10004, name: '智能手表', role: '家居', sex: '线下', no1: '02040', no2: '02040' }
  ],
  footerData: [
    { seq: '合计', name: '共 4 款', no1: '356' }
  ]
})

const exportEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.exportData({
      type: 'xlsx'
    })
  }
}
</script>
