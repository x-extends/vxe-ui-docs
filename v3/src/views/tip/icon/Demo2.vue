<template>
  <div>
    <div>
      <vxe-switch v-model="showIcon"></vxe-switch>
    </div>
    <vxe-tip status="primary" title="主题色" :show-icon="showIcon">
      通过开关控制图标显示
    </vxe-tip>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      showIcon: true
    }
  }
})
</script>
