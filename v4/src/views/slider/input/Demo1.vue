<template>
  <div>
    <vxe-slider v-model="val1" show-input style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val2" range show-input style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val3" show-input :input-config="{ width: 90, placeholder: '请输入' }" style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val4" show-input :input-config="{ width: 100, min: 0, max: 100, step: 10 }"></vxe-slider>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(30)
const val2 = ref([10, 60])
const val3 = ref(50)
const val4 = ref(30)
</script>
