<template>
  <div>
    <vxe-cascader v-model="val1" :options="treeList" size="xlarge"></vxe-cascader>
    <vxe-cascader v-model="val2" :options="treeList" size="large"></vxe-cascader>
    <vxe-cascader v-model="val3" :options="treeList"></vxe-cascader>
    <vxe-cascader v-model="val4" :options="treeList" size="medium"></vxe-cascader>
    <vxe-cascader v-model="val5" :options="treeList" size="small"></vxe-cascader>
    <vxe-cascader v-model="val6" :options="treeList" size="mini"></vxe-cascader>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeCascaderPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const val1 = ''
    const val2 = ''
    const val3 = ''
    const val4 = ''
    const val5 = ''
    const val6 = ''

    const treeList: VxeCascaderPropTypes.Options = [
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
      val4,
      val5,
      val6,
      treeList
    }
  }
})
</script>
