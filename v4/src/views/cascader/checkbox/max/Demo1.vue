<template>
  <div>
    <vxe-cascader v-model="val1" placeholder="最多选择 2 项" :options="treeList" :max="2" multiple show-checkbox clearable></vxe-cascader>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeCascaderPropTypes } from 'vxe-pc-ui'

const val1 = ref([])

const treeList = ref<VxeCascaderPropTypes.Options>([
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
])
</script>
