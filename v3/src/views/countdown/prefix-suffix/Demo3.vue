<template>
  <div>
    <vxe-countdown v-model="val1" :prefix-config="{ icon: 'vxe-icon-time' }" :suffix-config="{ icon: 'vxe-icon-lightning' }"></vxe-countdown>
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
