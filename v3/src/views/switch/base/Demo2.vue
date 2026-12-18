<template>
  <div>
    <vxe-switch v-model="val1" readonly></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: true
    }
  }
})
</script>
