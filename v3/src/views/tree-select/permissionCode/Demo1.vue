<template>
  <div>
    <vxe-tree-select v-model="val1" :options="treeList" permission-code="HomePage" title="有权限"></vxe-tree-select>
    <vxe-tree-select v-model="val2" :options="treeList" permission-code="AddUserBtn1" title="权限被禁用"></vxe-tree-select>
    <vxe-tree-select v-model="val3" :options="treeList" permission-code="UserDownloadPage" title="无权限显示"></vxe-tree-select>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTreeSelectPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const val1 = null
    const val2 = null
    const val3 = null

    const treeList: VxeTreeSelectPropTypes.Options = [
      { label: '节点2', value: '2' },
      {
        label: '节点3',
        value: '3',
        children: [
          { label: '节点3-1', value: '31' },
          { label: '节点3-2', value: '32' },
          {
            label: '节点3-3',
            value: '33',
            children: [
              { label: '节点3-3-1', value: '331' },
              { label: '节点3-3-2', value: '332' },
              { label: '节点3-3-3', value: '333' }
            ]
          },
          { label: '节点3-4', value: '34' }
        ]
      },
      {
        label: '节点4',
        value: '4',
        children: [
          { label: '节点4-1', value: '41' },
          { label: '节点4-2', value: '42' },
          {
            label: '节点4-3',
            value: '43',
            children: [
              { label: '节点4-3-1', value: '431' },
              { label: '节点4-3-2', value: '432' }
            ]
          }
        ]
      },
      { label: '节点5', value: '5' }
    ]

    return {
      val1,
      val2,
      val3,
      treeList
    }
  }
})
</script>
