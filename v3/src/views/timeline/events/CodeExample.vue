<template>
  <div>
    <CodeLight path="timeline/events/Demo1">
      <template #tip>
        <!--点击事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.timelineEvents')">
          <div>点击节点时触发 <code>click</code> 事件，可获取当前节点数据及索引</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
