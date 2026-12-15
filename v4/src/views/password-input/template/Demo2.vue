<template>
  <div>
    <vxe-password-input v-model="val1" placeholder="自定义后缀插槽">
      <template #suffix>
        <vxe-icon name="question-circle-fill"></vxe-icon>
      </template>
    </vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
</script>
