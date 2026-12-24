<template>
  <div>
    <CodeLight path="gantt/radio/trigger/Demo1">
      <template #tip>
        <!--显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRadioTrigger')">
          <div>单元格触发，通过 <ApiLink name="gantt" prop="radio-config" />.<ApiLink name="gantt" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/radio/trigger/Demo2">
      <template #tip>
        <!--点击行触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttRadioTriggerD21')">
          <div>通过 <ApiLink name="gantt" prop="radio-config" />.<ApiLink name="gantt" prop="trigger" />='row' 设置点击行触发勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
