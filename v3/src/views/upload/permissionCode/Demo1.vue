<template>
  <div>
    <p>
      <vxe-upload v-model="fileList1" permission-code="HomePage"></vxe-upload>
    </p>

    <p>
      <vxe-upload v-model="fileList2" permission-code="UserManagePage"></vxe-upload>
    </p>

    <p>
      <vxe-upload v-model="fileList3" permission-code="UserDownloadPage"></vxe-upload>
    </p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    const fileList1 = [
      { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]

    const fileList2 = [
      { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]

    const fileList3 = [
      { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]

    return {
      fileList1,
      fileList2,
      fileList3
    }
  }
})
</script>
