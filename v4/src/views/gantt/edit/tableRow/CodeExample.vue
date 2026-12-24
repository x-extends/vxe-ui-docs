<template>
  <div>
    <CodeLight path="gantt/edit/tableRow/Demo1">
      <template #tip>
        <!--编辑表格行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTableRow')">
          <div>支持整行编辑模式，可同时修改当前行的多个字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
