<template>
  <div>
    <vxe-upload v-model="fileList" class-name="demo-custom-upload" style="margin-bottom: 12px;"></vxe-upload>
    <vxe-upload v-model="fileList2" :class-name="classNameMethod"></vxe-upload>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUploadPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const fileList = [
      { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]
    const fileList2 = [
      { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]
    const classNameMethod: VxeUploadPropTypes.ClassName = () => 'demo-custom-upload-fn'

    return {
      fileList,
      fileList2,
      classNameMethod
    }
  }
})
</script>

<style lang="scss" scoped>
.demo-custom-upload {
  padding: 8px;
  border: 1px dashed #dcdcdc;
  border-radius: 4px;
}
.demo-custom-upload-fn {
  padding: 8px;
  border: 1px dashed #7db7ff;
  border-radius: 4px;
}
</style>
