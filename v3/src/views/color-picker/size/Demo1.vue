<template>
  <div>
    <vxe-color-picker v-model="val1" size="xlarge"></vxe-color-picker>
    <vxe-color-picker v-model="val2" size="large"></vxe-color-picker>
    <vxe-color-picker v-model="val3"></vxe-color-picker>
    <vxe-color-picker v-model="val4" size="medium"></vxe-color-picker>
    <vxe-color-picker v-model="val5" size="small"></vxe-color-picker>
    <vxe-color-picker v-model="val6" size="mini"></vxe-color-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 'rgb(255,0,0)',
      val2: 'rgba(255,0,0,1)',
      val3: 'rgb(255,0,0)',
      val4: 'rgba(255,0,0,1)',
      val5: '#ff0000',
      val6: '#ff0000'
    }
  }
})
</script>
