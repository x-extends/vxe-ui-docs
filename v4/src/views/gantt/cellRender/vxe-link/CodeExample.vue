<template>
  <div>
    <CodeLight path="gantt/cellRender/vxe-link/Demo1">
      <template #tip>
        <!--VxeLink 链接-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellRenderVxeLink')">
          <div>查看 <ApiLink name="link" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
