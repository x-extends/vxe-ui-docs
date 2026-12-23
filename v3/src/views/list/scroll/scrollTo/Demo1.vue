<template>
  <div>
    <vxe-button @click="scrollEvent('top')">滚动到顶部</vxe-button>
    <vxe-button @click="scrollEvent('middle')">滚动到中间</vxe-button>
    <vxe-button @click="scrollEvent('bottom')">滚动到底部</vxe-button>

    <vxe-list ref="listRef" v-bind="listOptions"></vxe-list>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeListInstance, VxeListProps, VxeWithRequired } from 'vxe-pc-ui'

interface RowVO {
  id: number
  parentId: number | null
  name: string
}

export default Vue.extend({
  data () {
    const listOptions: VxeWithRequired<VxeListProps<RowVO>, 'data'> = {
      height: 400,
      rowConfig: {
        contentField: 'name',
        height: 30
      },
      virtualYConfig: {
        enabled: true
      },
      data: []
    }

    return {
      listOptions
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    loadList () {
      fetch('/resource/json/provinces_list.json').then(res => res.json()).then((data: RowVO[]) => {
        this.listOptions.data = data
      })
    },
    scrollEvent (position: string) {
      const $list = this.$refs.listRef as VxeListInstance<RowVO>
      if ($list) {
        if (position === 'middle') {
          $list.scrollTo(0, Math.floor(this.listOptions.data.length / 2) * 30)
        } else if (position === 'bottom') {
          $list.scrollTo(0, this.listOptions.data.length * 30)
        } else {
          $list.scrollTo(0, 0)
        }
      }
    }
  }
})
</script>
