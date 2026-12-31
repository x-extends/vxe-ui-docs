<template>
  <div>
    <vxe-slider v-model="val1" show-tooltip :format-tooltip="formatTooltip"></vxe-slider>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 40
    }
  },
  methods: {
    formatTooltip (params: { value: number }) {
      return `${params.value}%`
    }
  }
})
</script>
