<template>
  <div>
    <vxe-progress v-model="val1" striped></vxe-progress>
    <br />
    <vxe-progress v-model="val2" striped animated></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 40,
      val2: 60
    }
  }
})
</script>
