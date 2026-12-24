<template>
  <div>
    <CodeLight path="gantt/toolbar/buttons/Demo1">
      <template #tip>
        <!--左侧按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttToolbarButtons')">
          <div>通过工具栏配置自定义左侧按钮，可按需添加常用操作</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
