<template>
  <div>
    <vxe-button status="primary" @click="loadList1Event">修改1</vxe-button>
    <vxe-button status="primary" @click="loadList2Event">修改2</vxe-button>
    <vxe-button status="primary" @click="loadList3Event">修改3</vxe-button>

    <vxe-list ref="listRef" v-bind="listOptions"></vxe-list>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeListInstance, VxeListProps } from 'vxe-pc-ui'

interface RowVO {
  id: string
  label: string
}

export default Vue.extend({
  data () {
    const listOptions: VxeListProps<RowVO> = {
      height: 400,
      rowConfig: {
        contentField: 'label'
      },
      virtualYConfig: {
        enabled: true
      },
      data: []
    }

    return {
      listOptions
    }
  },
  methods: {
    loadList1Event () {
      const $list = this.$refs.listRef as VxeListInstance<RowVO>
      if ($list) {
        $list.loadData([
          { id: '10008', label: '数据10008' },
          { id: '10009', label: '数据10009' },
          { id: '10010', label: '数据10010' },
          { id: '10011', label: '数据10011' },
          { id: '10012', label: '数据10012' }
        ])
      }
    },
    loadList2Event () {
      const $list = this.$refs.listRef as VxeListInstance<RowVO>
      if ($list) {
        $list.loadData([
          { id: '10003', label: '数据10003' },
          { id: '10004', label: '数据10004' },
          { id: '10005', label: '数据10005' },
          { id: '10006', label: '数据10006' },
          { id: '10007', label: '数据10007' },
          { id: '10008', label: '数据10008' },
          { id: '10009', label: '数据10009' },
          { id: '10010', label: '数据10010' },
          { id: '10011', label: '数据10011' },
          { id: '10012', label: '数据10012' },
          { id: '10013', label: '数据10013' }
        ])
      }
    },
    loadList3Event () {
      const $list = this.$refs.listRef as VxeListInstance<RowVO>
      if ($list) {
        $list.reloadData([
          { id: '10001', label: '数据10001' },
          { id: '10002', label: '数据10002' },
          { id: '10003', label: '数据10003' },
          { id: '10004', label: '数据10004' },
          { id: '10005', label: '数据10005' },
          { id: '10006', label: '数据10006' },
          { id: '10007', label: '数据10007' },
          { id: '10008', label: '数据10008' },
          { id: '10009', label: '数据10009' },
          { id: '10010', label: '数据10010' },
          { id: '10011', label: '数据10011' },
          { id: '10012', label: '数据10012' },
          { id: '10013', label: '数据10013' },
          { id: '10014', label: '数据10014' },
          { id: '10015', label: '数据10015' },
          { id: '10016', label: '数据10016' },
          { id: '10017', label: '数据10017' },
          { id: '10018', label: '数据10018' },
          { id: '10019', label: '数据10019' },
          { id: '10020', label: '数据10020' }
        ])
      }
    }
  }
})
</script>
