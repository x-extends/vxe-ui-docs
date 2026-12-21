<template>
  <div>
    <CodeLight path="card/scrollbar/native/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardScrollbarNativeScrollbar')">
          <div>演示 <ApiLink name="card" /> 的原生滚动条，通过 <ApiLink name="card" prop="use-scrollbar" /> 关闭虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
