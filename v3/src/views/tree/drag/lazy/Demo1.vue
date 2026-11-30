<template>
  <div>
    <vxe-tip status="primary" title="操作说明" icon="vxe-icon-question-circle-fill">
      <div>拖拽排序：鼠标拖拽可以将数据拖拽移动到任意节点中</div>
      <div>拖拽到子级：鼠标拖拽的同时按住 Ctrl 键或 Command 键移动到子级</div>
    </vxe-tip>
    <vxe-tree v-bind="treeOptions"></vxe-tree>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTreeProps } from 'vxe-pc-ui'

interface NodeVO {
  title: string
  id: string
  parentId?: string | null
  hasChild?: boolean
}

const getNodeListApi = (node: any) => {
  return new Promise<NodeVO[]>(resolve => {
    // 模拟后端接口
    setTimeout(() => {
      resolve([
        { title: `${node.title}-1`, id: `${node.id}1`, hasChild: Math.random() * 10 < 6 },
        { title: `${node.title}-2`, id: `${node.id}2`, hasChild: Math.random() * 10 < 6 }
      ])
    }, 500)
  })
}

export default Vue.extend({
  data () {
    const treeOptions: VxeTreeProps<NodeVO> = {
      transform: true,
      lazy: true,
      drag: true,
      dragConfig: {
        isCrossDrag: true,
        isSelfToChildDrag: true,
        isToChildDrag: true
      },
      nodeConfig: {
        isHover: true
      },
      loadMethod ({ node }) {
        return getNodeListApi(node)
      },
      data: [
        { title: '节点2', id: '2', hasChild: true },
        { title: '节点3', id: '3', hasChild: true },
        { title: '节点4', id: '4', hasChild: true },
        { title: '节点5', id: '5', hasChild: false }
      ]
    }

    return {
      treeOptions
    }
  }
})
</script>
