<template>
  <div>
    <vxe-countdown v-model="val1" :suffix-config="{ content: ' 秒后结束' }"></vxe-countdown>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 40000
    }
  }
})
</script>
