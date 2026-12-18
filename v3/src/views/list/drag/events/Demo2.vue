<template>
  <div>
    <div style="display: flex; gap: 16px;">
      <vxe-list v-bind="list1Options" @row-dragover="rowDragoverEvent" @row-remove-dragend="rowRemoveDragendEvent" @row-insert-dragend="rowInsertDragendEvent"></vxe-list>
      <vxe-list v-bind="list2Options"></vxe-list>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      list1Options: {
        height: 300,
        rowConfig: { keyField: 'id', contentField: 'label', isHover: true },
        dragConfig: { isCrossListDrag: true },
        virtualYConfig: { enabled: true },
        data: [
          { id: '1100001', label: '11数据1' },
          { id: '1100002', label: '11数据2' },
          { id: '1100003', label: '11数据3' },
          { id: '1100004', label: '11数据4' },
          { id: '1100005', label: '11数据5' },
          { id: '1100006', label: '11数据6' },
          { id: '1100007', label: '11数据7' },
          { id: '1100008', label: '11数据8' },
          { id: '1100009', label: '11数据9' },
          { id: '1100010', label: '11数据10' }
        ]
      },
      list2Options: {
        height: 300,
        rowConfig: { keyField: 'id', contentField: 'label', isHover: true },
        dragConfig: { isCrossListDrag: true },
        virtualYConfig: { enabled: true },
        data: [
          { id: '2200001', label: '22数据1' },
          { id: '2200002', label: '22数据2' },
          { id: '2200003', label: '22数据3' },
          { id: '2200004', label: '22数据4' },
          { id: '2200005', label: '22数据5' },
          { id: '2200006', label: '22数据6' },
          { id: '2200007', label: '22数据7' },
          { id: '2200008', label: '22数据8' },
          { id: '2200009', label: '22数据9' },
          { id: '2200010', label: '22数据10' }
        ]
      }
    }
  },
  methods: {
    rowDragoverEvent (params: any) {
      console.log('row-dragover', params)
      VxeUI.modal.message({ content: `拖拽经过 ${params.targetRow.label}`, status: 'info' })
    },
    rowRemoveDragendEvent (params: any) {
      console.log('row-remove-dragend', params)
      VxeUI.modal.message({ content: '行已从原列表中移除', status: 'info' })
    },
    rowInsertDragendEvent (params: any) {
      console.log('row-insert-dragend', params)
      VxeUI.modal.message({ content: '行已插入到目标列表', status: 'info' })
    }
  }
})
</script>
