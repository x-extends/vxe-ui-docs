<template>
  <div>
    <vxe-switch v-model="isEditable"></vxe-switch>

    <vxe-date-picker v-model="val1" :editable="isEditable" :popup-config="popupConfig"></vxe-date-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeDatePickerPropTypes } from 'vxe-pc-ui'

const isEditable = ref(false)
const val1 = ref()

const popupConfig = reactive<VxeDatePickerPropTypes.PopupConfig>({
  enabled: false
})
</script>
