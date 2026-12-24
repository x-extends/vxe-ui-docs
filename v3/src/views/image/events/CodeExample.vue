<template>
  <div>
    <CodeLight path="image/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageEvents')">
          <div>演示 <ApiLink name="image" /> 的事件监听</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
