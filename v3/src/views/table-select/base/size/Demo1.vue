<template>
  <div>
    <vxe-table-select v-model="val1" :columns="columnList" :options="tableData" size="xlarge"></vxe-table-select>
    <vxe-table-select v-model="val2" :columns="columnList" :options="tableData" size="large"></vxe-table-select>
    <vxe-table-select v-model="val3" :columns="columnList" :options="tableData"></vxe-table-select>
    <vxe-table-select v-model="val4" :columns="columnList" :options="tableData" size="medium"></vxe-table-select>
    <vxe-table-select v-model="val5" :columns="columnList" :options="tableData" size="small"></vxe-table-select>
    <vxe-table-select v-model="val6" :columns="columnList" :options="tableData" size="mini"></vxe-table-select>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableSelectPropTypes } from 'vxe-pc-ui'

interface RowVO {
  value: number
  label: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const columnList: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: 'Name' },
      { field: 'role', title: 'Role' },
      { field: 'sex', title: 'Sex' },
      { field: 'address', title: 'Address' }
    ]

    const tableData: RowVO[] = [
      { value: 10001, label: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'test abc' },
      { value: 10002, label: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou' },
      { value: 10003, label: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai' },
      { value: 10004, label: 'Test4', role: 'Designer', sex: 'Women', age: 24, address: 'Shanghai' }
    ]

    return {
      val1: null,
      val2: null,
      val3: null,
      val4: 10002,
      val5: null,
      val6: 10004,
      columnList,
      tableData
    }
  }
})
</script>
