<template>
  <div>
    <vxe-tree-select v-model="val1" placeholder="最多选择 2 项" :options="treeList" :max="2" multiple show-checkbox show-checked-button clearable></vxe-tree-select>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTreeSelectPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const val1: string[] = []

    const treeList: VxeTreeSelectPropTypes.Options = [
      { label: '节点2', value: '2' },
      {
        label: '节点3',
        value: '3',
        children: [
          { label: '节点3-1', value: '31' },
          { label: '节点3-2', value: '32' },
          { label: '节点3-3', value: '33' }
        ]
      },
      { label: '节点4', value: '4' },
      { label: '节点5', value: '5' }
    ]

    return {
      val1,
      treeList
    }
  }
})
</script>
