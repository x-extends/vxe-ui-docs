<template>
  <div>
    <CodeLight path="gantt/checkbox/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxHighlight')">
          <div>通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
