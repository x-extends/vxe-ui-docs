<template>
  <div>
    <CodeLight path="layout/header/Demo1">
      <template #tip>
        <!--头部固定，中间内容区滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutHeader')">
          <div>头部位于顶部，左侧区与中间内容区滚动，底部位于内容区下方</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
