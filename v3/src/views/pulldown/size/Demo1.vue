<template>
  <div>
    <vxe-pulldown v-model="show1" size="xlarge" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">xlarge 尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show2" size="large" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">large 尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show3" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">默认尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show4" size="medium" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">medium 尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show5" size="small" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">small 尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show6" size="mini" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">mini 尺寸</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxePulldownPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const pullOptions: VxePulldownPropTypes.Options = [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' }
    ]

    return {
      pullOptions,
      show1: false,
      show2: false,
      show3: false,
      show4: false,
      show5: false,
      show6: false
    }
  }
})
</script>
