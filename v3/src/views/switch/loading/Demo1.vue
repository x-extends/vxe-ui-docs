<template>
  <div>
    <vxe-switch v-model="val1" loading></vxe-switch>
    <vxe-switch v-model="val2" loading></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: true,
      val2: false
    }
  }
})
</script>
