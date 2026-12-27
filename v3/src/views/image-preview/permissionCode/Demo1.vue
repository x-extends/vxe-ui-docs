<template>
  <div>
    <vxe-image-preview v-model="val1" permission-code="HomePage" title="有权限" :url-list="urlList" style="height: 300px"></vxe-image-preview>
    <vxe-image-preview v-model="val3" permission-code="UserDownloadPage" title="无权限显示" :url-list="urlList" style="height: 300px"></vxe-image-preview>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    const urlList = [
      'https://vxeui.com/resource/img/fj573.jpeg',
      'https://vxeui.com/resource/img/fj562.png',
      'https://vxeui.com/resource/img/fj187.jpg'
    ]

    return {
      val1: 0,
      val3: 0,
      urlList
    }
  }
})
</script>
