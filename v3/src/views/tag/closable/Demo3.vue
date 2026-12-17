<template>
  <div>
    <div>
      <vxe-switch v-model="showTag"></vxe-switch>
    </div>
    <vxe-tag v-if="showTag" content="监听 close 事件" closable @close="closeTag"></vxe-tag>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      showTag: true
    }
  },
  methods: {
    closeTag () {
      this.showTag = false
    }
  }
})
</script>
