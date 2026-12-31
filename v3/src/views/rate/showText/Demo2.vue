<template>
  <div>
    <vxe-rate v-model="val2" show-text :format-method="formatMethod"></vxe-rate>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val2: 4
    }
  },
  methods: {
    formatMethod ({ value }: { value: number }) {
      return `${value} 分`
    }
  }
})
</script>
