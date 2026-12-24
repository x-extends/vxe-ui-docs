<template>
  <div>
    <CodeLight path="gantt/events/scroll/Demo1">
      <template #tip>
        <!--滚动事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEventsScroll')">
          <div>可以通过 <ApiLink name="gantt" prop="scroll" /> 监听滚动条事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
