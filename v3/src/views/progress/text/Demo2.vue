<template>
  <div>
    <vxe-progress v-model="val1" :width="240" :stroke-width="16" text-inside></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 60
    }
  }
})
</script>
