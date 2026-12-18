<template>
  <div>
    <vxe-tag content="点击标签" @click="clickEvent"></vxe-tag>
    <span style="margin-left: 12px;">{{ statusText }}</span>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      statusText: ''
    }
  },
  methods: {
    clickEvent () {
      this.statusText = '点击了标签'
    }
  }
})
</script>
