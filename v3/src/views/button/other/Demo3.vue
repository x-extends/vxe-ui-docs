<template>
  <div>
    <vxe-button content="鼠标移入移出" @mouseenter="mouseenterEvent" @mouseleave="mouseleaveEvent"></vxe-button>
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
    mouseenterEvent () {
      this.statusText = '鼠标移入了按钮'
    },
    mouseleaveEvent () {
      this.statusText = '鼠标移出了按钮'
    }
  }
})
</script>
