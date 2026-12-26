<template>
  <div>
    <div>
      <vxe-switch v-model="showClose"></vxe-switch>
    </div>
    <vxe-tip title="标题" :show-close="showClose">
      显示关闭按钮
    </vxe-tip>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      showClose: true
    }
  }
})
</script>
