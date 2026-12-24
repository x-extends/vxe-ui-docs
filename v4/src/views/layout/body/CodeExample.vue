<template>
  <div>
    <CodeLight path="layout/body/Demo1">
      <template #tip>
        <!--左侧与内容区滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutBody')">
          <div>左侧区与中间内容区滚动，头部和底部位于上下两侧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
