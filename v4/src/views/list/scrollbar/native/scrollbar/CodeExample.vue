<template>
  <div>
    <CodeLight path="list/scrollbar/native/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollbarNativeScrollbar')">
          <div>不开启 <ApiLink name="list" prop="use-scrollbar" /> 时使用原生滚动条，示例中列表项宽度超出容器宽度，可以体验原生滚动条的横向滚动效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
