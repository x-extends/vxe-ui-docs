<template>
  <div>
    <CodeLight path="drawer/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerUseScrollbarScrollbar')">
          <div>默认是使用原生滚动条，可以通过 <ApiLink name="drawer" prop="use-scrollbar" /> 使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
