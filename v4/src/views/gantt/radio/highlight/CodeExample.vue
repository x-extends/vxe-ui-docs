<template>
  <div>
    <CodeLight path="gantt/radio/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRadioHighlight')">
          <div>通过 <ApiLink name="gantt" prop="radio-config" />.<ApiLink name="gantt" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
