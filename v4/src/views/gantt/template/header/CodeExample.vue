<template>
  <div>
    <CodeLight path="gantt/template/header/Demo1">
      <template #tip>
        <!--自定义表头模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateHeader')">
          <div>表头单元格模板，使用插槽 <ApiLink name="column" prop="header" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/header/Demo2">
      <template #tip>
        <!--自定义表头模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateHeaderD21')">
          <div>使用 JSX <ApiLink name="column" prop="header" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
