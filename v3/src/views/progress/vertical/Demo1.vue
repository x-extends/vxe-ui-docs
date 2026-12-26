<template>
  <div>
    <vxe-progress v-model="val1" vertical :width="160"></vxe-progress>
    <vxe-progress v-model="val2" vertical :width="160" striped animated></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 45,
      val2: 65
    }
  }
})
</script>
