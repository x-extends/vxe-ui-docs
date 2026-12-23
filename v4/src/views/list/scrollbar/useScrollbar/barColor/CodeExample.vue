<template>
  <div>
    <CodeLight path="list/scrollbar/useScrollbar/barColor/Demo1">
      <template #tip>
        <!--滚动条颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollbarUseScrollbarBarColor')">
          <div>可以通过 CSS 变量修改滚动条背景色，示例中在列表容器上设置 --vxe-ui-scrollbar-track-background-color、--vxe-ui-scrollbar-thumb-background-color 等变量，通过取色器动态调整轨道背景色与滑块背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
