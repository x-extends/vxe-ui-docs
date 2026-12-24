<template>
  <div>
    <CodeLight path="gantt/checkbox/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxTrigger')">
          <div>单元格触发，通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/checkbox/trigger/Demo2">
      <template #tip>
        <!--点击行触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCheckboxTriggerD21')">
          <div>通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="trigger" />='row' 设置点击行触发勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
