<template>
  <div>
    <vxe-icon-picker v-model="val1" size="xlarge"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" size="large"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3"></vxe-icon-picker>
    <vxe-icon-picker v-model="val4" size="medium"></vxe-icon-picker>
    <vxe-icon-picker v-model="val5" size="small"></vxe-icon-picker>
    <vxe-icon-picker v-model="val6" size="mini"></vxe-icon-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 'vxe-icon-home',
      val2: 'vxe-icon-home',
      val3: 'vxe-icon-home',
      val4: 'vxe-icon-home',
      val5: 'vxe-icon-home',
      val6: 'vxe-icon-home'
    }
  }
})
</script>
