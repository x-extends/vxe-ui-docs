<template>
  <div>
    <div style="margin-top: 200px;">
      <vxe-pulldown v-model="show1" :options="pullOptions" :popup-config="{ trigger: 'click', placement: 'bottom' }" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">下方展开</vxe-button>
          <vxe-icon name="arrow-down"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
    <div style="margin-top: 200px;">
      <vxe-pulldown v-model="show2" :options="pullOptions" :popup-config="{ trigger: 'click', placement: 'top' }" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">上方展开</vxe-button>
          <vxe-icon name="arrow-up"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxePulldownPropTypes } from 'vxe-pc-ui'

const pullOptions = ref<VxePulldownPropTypes.Options>([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
])

const show1 = ref(false)
const show2 = ref(false)
</script>
