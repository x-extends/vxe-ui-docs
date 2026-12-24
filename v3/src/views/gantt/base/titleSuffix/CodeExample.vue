<template>
  <div>
    <CodeLight path="gantt/base/titleSuffix/Demo1">
      <template #tip>
        <!--标题后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseTitleSuffix')">
          <div>通过 <ApiLink name="gantt" prop="title-suffix" /> 设置列头标题的后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
