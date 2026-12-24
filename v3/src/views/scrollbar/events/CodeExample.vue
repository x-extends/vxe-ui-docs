<template>
  <div>
    <CodeLight path="scrollbar/events/Demo1">
      <template #tip>
        <!--滚动事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarEvents')">
          <div>监听 <ApiLink name="scrollbar" prop="scroll" /> 可以获取滚动信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
