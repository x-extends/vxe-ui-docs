<template>
  <div>
    <CodeLight path="modal/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalScrollbarUseScrollbarScrollbar')">
          <div>默认是使用原生滚动条，可以通过 <ApiLink name="modal" prop="use-scrollbar" /> 使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
