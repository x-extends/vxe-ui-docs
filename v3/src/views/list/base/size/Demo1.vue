<template>
  <div>
    <div style="margin-bottom: 8px;">
      <vxe-radio-group v-model="listOptions.size">
        <vxe-radio-button checked-value="large" content="large"></vxe-radio-button>
        <vxe-radio-button checked-value="medium" content="medium"></vxe-radio-button>
        <vxe-radio-button checked-value="small" content="small"></vxe-radio-button>
        <vxe-radio-button checked-value="mini" content="mini"></vxe-radio-button>
      </vxe-radio-group>
    </div>
    <vxe-list v-bind="listOptions"></vxe-list>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      listOptions: {
        height: 300,
        rowConfig: { keyField: 'id', contentField: 'label', isHover: true },
        virtualYConfig: { enabled: true },
        size: 'medium',
        data: [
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
        ]
      }
    }
  }
})
</script>
