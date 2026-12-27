<template>
  <div>
    <vxe-pulldown v-model="showPull1" permission-code="HomePage" :popup-config="{ trigger: 'click' }">
      <template #default>
        <vxe-button mode="text" icon="vxe-icon-arrow-down">下拉菜单（有权限）</vxe-button>
      </template>
      <template #dropdown>
        <div>
          <vxe-link @click="clickEvent(1)">菜单1</vxe-link>
          <vxe-link @click="clickEvent(2)">菜单2</vxe-link>
        </div>
      </template>
    </vxe-pulldown>

    <vxe-pulldown v-model="showPull2" permission-code="AddUserBtn1" :popup-config="{ trigger: 'click' }">
      <template #default>
        <vxe-button mode="text" icon="vxe-icon-arrow-down">下拉菜单（权限被禁用）</vxe-button>
      </template>
      <template #dropdown>
        <div>
          <vxe-link @click="clickEvent(1)">菜单1</vxe-link>
          <vxe-link @click="clickEvent(2)">菜单2</vxe-link>
        </div>
      </template>
    </vxe-pulldown>

    <vxe-pulldown v-model="showPull3" permission-code="UserDownloadPage" :popup-config="{ trigger: 'click' }">
      <template #default>
        <vxe-button mode="text" icon="vxe-icon-arrow-down">下拉菜单（无权限显示）</vxe-button>
      </template>
      <template #dropdown>
        <div>
          <vxe-link @click="clickEvent(1)">菜单1</vxe-link>
          <vxe-link @click="clickEvent(2)">菜单2</vxe-link>
        </div>
      </template>
    </vxe-pulldown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const showPull1 = ref(false)
const showPull2 = ref(false)
const showPull3 = ref(false)

const clickEvent = (num: number) => {
  showPull1.value = false
  showPull2.value = false
  showPull3.value = false
  console.log(num)
}
</script>
