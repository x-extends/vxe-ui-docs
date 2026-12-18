<template>
  <div>
    <vxe-switch v-model="val1" open-active-icon="vxe-icon-check" close-active-icon="vxe-icon-close"></vxe-switch>
    <vxe-switch v-model="val2" open-active-icon="vxe-icon-star-fill" close-active-icon="vxe-icon-star"></vxe-switch>
    <vxe-switch v-model="val3" open-active-icon="vxe-icon-fixed-fill" close-active-icon="vxe-icon-fixed"></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: false,
      val2: true,
      val3: false
    }
  }
})
</script>
