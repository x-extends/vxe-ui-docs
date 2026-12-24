<template>
  <div>
    <CodeLight path="gantt/toolbar/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttToolbarIcon')">
          <div>自定义工具栏按钮图标，可以局部替换也可全局替换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
