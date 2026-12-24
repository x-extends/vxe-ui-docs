<template>
  <div>
    <CodeLight path="gantt/events/rendered/Demo1">
      <template #tip>
        <!--数据加载事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEventsRendered')">
          <div>可以通过 <ApiLink name="gantt" prop="data-change" />、<ApiLink name="gantt" prop="init-rendered" />、<ApiLink name="gantt" prop="data-rendered" /> 等监听数据变化事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
