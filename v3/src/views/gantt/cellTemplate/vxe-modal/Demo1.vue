<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="selectEvent(row)">关联订单</vxe-button>
      </template>
    </vxe-gantt>

    <vxe-modal
      resize
      show-footer
      show-confirm-button
      show-cancel-button
      show-maximize
      v-model="showPopup"
      title="关联订单"
      height="400"
      width="800"
      @show="showSubEvent"
      @confirm="confirmSubEvent">
      <vxe-grid ref="productGridRef" v-bind="productGridOptions"></vxe-grid>
    </vxe-modal>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  productId: number | null
  productName: string
  productPrice: number| null
  start: string
  end: string
  progress: number
  title: string
}

interface ProductVO {
  id: number
  name: string
  price: number
}

export default Vue.extend({
  data () {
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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '采购人员', minWidth: 200 },
        { field: 'productName', title: '商品名称', minWidth: 200 },
        { field: 'productPrice', title: '商品价格', width: 120 },
        { title: '操作', width: 200, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, title: '项目立项', productId: null, start: '2024-03-01', end: '2024-03-05', progress: 50, productName: '', productPrice: null },
        { id: 10002, title: '需求确认', productId: 1002, start: '2024-03-01', end: '2024-03-05', progress: 50, productName: 'Vxe 企业版授权', productPrice: 12499 },
        { id: 10003, title: '方案评审', productId: null, start: '2024-03-01', end: '2024-03-05', progress: 50, productName: '', productPrice: null }
      ]
    }

    const productGridOptions: VxeGridProps<ProductVO> = {
      border: true,
      height: '100%',
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'radio', width: 60 },
        { field: 'title', title: '任务名称' },
        { field: 'price', title: '价格' }
      ],
      data: [
        { id: 1001, name: 'Vxe 企业版授权', price: 12499 },
        { id: 1002, name: 'Vxe 高级筛选扩展', price: 1099 },
        { id: 1003, name: 'Vxe 零代码平台', price: 16888 }
      ]
    }

    return {
      ganttOptions,
      productGridOptions,
      showPopup: false,
      selectRow: null as RowVO | null
    }
  },
  methods: {
    selectEvent (row: RowVO) {
      this.showPopup = true
      this.selectRow = row
    },
    showSubEvent () {
      const $productGrid = this.$refs.productGridRef as VxeGridInstance<ProductVO>
      if ($productGrid) {
        const row = this.selectRow
        if (row && row.productId) {
          const productRow = $productGrid.getRowById(row.productId)
          $productGrid.setRadioRow(productRow)
        } else {
          $productGrid.clearRadioRow()
        }
      }
    },
    confirmSubEvent () {
      const $productGrid = this.$refs.productGridRef as VxeGridInstance<ProductVO>
      if ($productGrid) {
        const row = this.selectRow
        const selectProduct = $productGrid.getRadioRecord()
        if (row && selectProduct) {
          row.productId = selectProduct.id
          row.productName = selectProduct.name
          row.productPrice = selectProduct.price
        }
      }
    }
  }
})
</script>
