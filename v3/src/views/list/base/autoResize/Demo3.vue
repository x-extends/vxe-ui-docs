<template>
  <div>
    <div style="margin-bottom: 8px;">
      <vxe-radio-group v-model="containerHeight">
        <vxe-radio-button :checked-value="200" content="200px"></vxe-radio-button>
        <vxe-radio-button :checked-value="400" content="400px"></vxe-radio-button>
        <vxe-radio-button :checked-value="600" content="600px"></vxe-radio-button>
      </vxe-radio-group>
      <vxe-button status="primary" @click="resizeEvent">触发重算</vxe-button>
    </div>
    <div :style="{ height: containerHeight + 'px' }">
      <vxe-list v-bind="listOptions" :sync-resize="syncResize"></vxe-list>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeListProps } from 'vxe-pc-ui'

interface RowVO {
  id: string
  label: string
}

export default Vue.extend({
  data () {
    const listOptions: VxeListProps<RowVO> = {
      height: '100%',
      rowConfig: { keyField: 'id', contentField: 'label', isHover: true },
      virtualYConfig: { enabled: true },
      data: [
        { id: '10000001', label: '100数据1' },
        { id: '10000002', label: '100数据2' },
        { id: '10000003', label: '100数据3' },
        { id: '10000004', label: '100数据4' },
        { id: '10000005', label: '100数据5' },
        { id: '10000006', label: '100数据6' },
        { id: '10000007', label: '100数据7' },
        { id: '10000008', label: '100数据8' },
        { id: '10000009', label: '100数据9' },
        { id: '10000010', label: '100数据10' },
        { id: '10000011', label: '100数据11' },
        { id: '10000012', label: '100数据12' },
        { id: '10000013', label: '100数据13' },
        { id: '10000014', label: '100数据14' },
        { id: '10000015', label: '100数据15' },
        { id: '10000016', label: '100数据16' },
        { id: '10000017', label: '100数据17' },
        { id: '10000018', label: '100数据18' },
        { id: '10000019', label: '100数据19' },
        { id: '10000020', label: '100数据20' }
      ]
    }

    return {
      containerHeight: 400,
      syncResize: 1,
      listOptions
    }
  },
  methods: {
    resizeEvent () {
      this.syncResize++
    }
  }
})
</script>
