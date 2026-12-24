<template>
  <div>
    <CodeLight path="gantt/checkbox/batch/Demo1">
      <template #tip>
        <!--按键批量范围选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxBatch')">
          <div>通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="isShiftKey" /> 启用批量选中,启用后按住快捷键和鼠标批量选取</div>
        </vxe-tip>
      </template>
    </CodeLight>
    <CodeLight path="gantt/checkbox/batch/Demo2">
      <template #tip>
        <!--树表格-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCheckboxBatchD21')">
          <div>树表格场景下通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="isShiftKey" /> 启用批量范围选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
