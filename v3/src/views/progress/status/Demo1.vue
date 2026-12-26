<template>
  <div>
    <vxe-progress v-model="val1" status="primary"></vxe-progress>
    <br />
    <vxe-progress v-model="val2" status="success"></vxe-progress>
    <br />
    <vxe-progress v-model="val3" status="info"></vxe-progress>
    <br />
    <vxe-progress v-model="val4" status="warning"></vxe-progress>
    <br />
    <vxe-progress v-model="val5" status="error"></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 30,
      val2: 45,
      val3: 60,
      val4: 75,
      val5: 90
    }
  }
})
</script>
