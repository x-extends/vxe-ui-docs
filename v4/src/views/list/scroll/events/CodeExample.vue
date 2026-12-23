<template>
  <div>
    <CodeLight path="list/scroll/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollEvents')">
          <div>滚动列表时会触发 <ApiLink name="list" prop="scroll" /> 事件，示例中在控制台输出滚动位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
