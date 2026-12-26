<template>
  <div>
    <vxe-tabs :options="tabList">
      <template #default1>内容1</template>
      <template #default2>内容2</template>
      <template #default3>内容3</template>
      <template #default4>内容4</template>
      <template #default5>内容5</template>
    </vxe-tabs>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTabsPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const tabList: VxeTabsPropTypes.Options = [
      { name: '1', title: '标题1', slots: { default: 'default1' } },
      { name: '2', title: '标题2（禁用）', disabled: true, slots: { default: 'default2' } },
      { name: '3', title: '标题3', slots: { default: 'default3' } },
      { name: '4', title: '标题4（禁用）', disabled: true, slots: { default: 'default4' } },
      { name: '5', title: '标题5', slots: { default: 'default5' } }
    ]

    return {
      tabList
    }
  }
})
</script>
