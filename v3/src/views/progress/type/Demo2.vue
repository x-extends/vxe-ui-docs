<template>
  <div>
    <vxe-progress v-model="val1" type="circle"></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 50
    }
  }
})
</script>
