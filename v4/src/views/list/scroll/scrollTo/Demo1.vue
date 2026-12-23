<template>
  <div>
    <vxe-button @click="scrollEvent('top')">滚动到顶部</vxe-button>
    <vxe-button @click="scrollEvent('middle')">滚动到中间</vxe-button>
    <vxe-button @click="scrollEvent('bottom')">滚动到底部</vxe-button>

    <vxe-list ref="listRef" v-bind="listOptions"></vxe-list>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeListInstance, VxeListProps, VxeWithRequired } from 'vxe-pc-ui'

interface RowVO {
  id: number
  parentId: number | null
  name: string
}

const listRef = ref<VxeListInstance<RowVO>>()

const listOptions = reactive<VxeWithRequired<VxeListProps<RowVO>, 'data'>>({
  height: 400,
  rowConfig: {
    contentField: 'name',
    height: 30
  },
  virtualYConfig: {
    enabled: true
  },
  data: []
})

const loadList = () => {
  fetch('https://vxeui.com/resource/json/provinces_list.json').then(res => res.json()).then((data: RowVO[]) => {
    listOptions.data = data
  })
}

const scrollEvent = (position: string) => {
  const $list = listRef.value
  if ($list) {
    if (position === 'middle') {
      $list.scrollTo(0, Math.floor(listOptions.data.length / 2) * 30)
    } else if (position === 'bottom') {
      $list.scrollTo(0, listOptions.data.length * 30)
    } else {
      $list.scrollTo(0, 0)
    }
  }
}

loadList()
</script>
