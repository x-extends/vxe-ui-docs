<template>
  <div>
    <CodeLight path="tag/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagEvents')">
          <div>监听 <ApiLink name="tag" prop="click" /> 事件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tag/events/Demo2">
      <template #tip>
        <!--双击事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.tagEventsD21')">
          <div>监听 <ApiLink name="tag" prop="dblclick" /> 事件，双击标签触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
