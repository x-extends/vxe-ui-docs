<template>
  <div>
    <div>
      <vxe-switch v-model="showTag"></vxe-switch>
    </div>
    <vxe-tag v-if="showTag" content="监听 close 事件" closable @close="closeTag"></vxe-tag>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const showTag = ref(true)

const closeTag = () => {
  showTag.value = false
}
</script>
