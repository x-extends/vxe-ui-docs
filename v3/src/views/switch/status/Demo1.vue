<template>
  <div>
    <vxe-switch v-model="val1" status="primary"></vxe-switch>
    <vxe-switch v-model="val2" status="success"></vxe-switch>
    <vxe-switch v-model="val3" status="info"></vxe-switch>
    <vxe-switch v-model="val4" status="warning"></vxe-switch>
    <vxe-switch v-model="val5" status="error"></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: true,
      val2: true,
      val3: true,
      val4: true,
      val5: true
    }
  }
})
</script>
