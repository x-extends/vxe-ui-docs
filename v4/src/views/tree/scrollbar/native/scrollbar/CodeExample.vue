<template>
  <div>
    <CodeLight path="tree/scrollbar/native/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollbarNativeScrollbar')">
          <div>设置 <ApiLink name="tree" prop="use-scrollbar" /> 为 false 时使用原生滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
