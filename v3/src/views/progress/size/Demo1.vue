<template>
  <div>
    <vxe-progress v-model="val1" size="xlarge"></vxe-progress>
    <br />
    <vxe-progress v-model="val2" size="large"></vxe-progress>
    <br />
    <vxe-progress v-model="val3"></vxe-progress>
    <br />
    <vxe-progress v-model="val4" size="medium"></vxe-progress>
    <br />
    <vxe-progress v-model="val5" size="small"></vxe-progress>
    <br />
    <vxe-progress v-model="val6" size="mini"></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 90,
      val2: 80,
      val3: 70,
      val4: 60,
      val5: 50,
      val6: 40
    }
  }
})
</script>
