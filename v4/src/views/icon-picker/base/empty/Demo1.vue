<template>
  <div>
    <vxe-icon-picker v-model="val1" :icons="[]" empty-text="暂无图标" style="margin-bottom: 8px;"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" :icons="[]">
      <template #empty>
        <div>自定义空数据模板</div>
      </template>
    </vxe-icon-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
const val2 = ref('')
</script>
