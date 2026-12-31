<template>
  <div>
    <vxe-table-select v-model="val1" placeholder="请选择" :columns="columnList" :options="[]" empty-text="暂无数据" style="margin-bottom: 8px;"></vxe-table-select>
    <vxe-table-select v-model="val2" placeholder="请选择" :columns="columnList" :options="[]">
      <template #empty>
        <div>自定义空数据模板</div>
      </template>
    </vxe-table-select>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableSelectPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const columnList: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: 'Name' },
      { field: 'role', title: 'Role' }
    ]

    return {
      val1: null,
      val2: null,
      columnList
    }
  }
})
</script>
