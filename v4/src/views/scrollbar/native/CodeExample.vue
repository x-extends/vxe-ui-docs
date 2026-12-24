<template>
  <div>
    <CodeLight path="scrollbar/native/Demo1">
      <template #tip>
        <!--原生滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarNative')">
          <div>通过 <ApiLink name="scrollbar" prop="native" /> 设置为原生滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
