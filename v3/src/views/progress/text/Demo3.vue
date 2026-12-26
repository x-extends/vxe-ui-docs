<template>
  <div>
    <vxe-progress v-model="val1" :format-method="formatMethod"></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 65
    }
  },
  methods: {
    formatMethod ({ percentage }: { percentage: number }) {
      return `进度 ${percentage}%`
    }
  }
})
</script>
