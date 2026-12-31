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

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeTableSelectPropTypes } from 'vxe-pc-ui'

const val1 = ref()
const val2 = ref()

const columnList: VxeTableSelectPropTypes.Columns = [
  { field: 'label', title: 'Name' },
  { field: 'role', title: 'Role' }
]
</script>
