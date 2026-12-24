<template>
  <div>
    <CodeLight path="gantt/cellTemplate/vxe-text/Demo1">
      <template #tip>
        <!--VxeText 文本-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellTemplateVxeText')">
          <div>查看 <ApiLink name="text" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
