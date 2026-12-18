<template>
  <div>
    <vxe-tag content="双击标签" @dblclick="dblclickEvent"></vxe-tag>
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
    dblclickEvent () {
      this.statusText = '双击了标签'
    }
  }
})
</script>
