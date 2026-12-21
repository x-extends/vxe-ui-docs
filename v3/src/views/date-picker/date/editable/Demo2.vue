<template>
  <div>
    <vxe-switch v-model="isEditable"></vxe-switch>

    <vxe-date-picker v-model="val1" :editable="isEditable" :popup-config="popupConfig"></vxe-date-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeDatePickerPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const isEditable = false
    const val1 = ''
    const popupConfig: VxeDatePickerPropTypes.PopupConfig = {
      enabled: false
    }

    return {
      isEditable,
      val1,
      popupConfig
    }
  }
})
</script>
