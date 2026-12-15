<template>
  <div>
    <vxe-password-input v-model="val1" placeholder="自定义前缀插槽">
      <template #prefix>
        <vxe-icon name="lock-fill"></vxe-icon>
      </template>
    </vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
</script>
