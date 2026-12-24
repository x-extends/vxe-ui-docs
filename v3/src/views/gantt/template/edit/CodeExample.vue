<template>
  <div>
    <CodeLight path="gantt/template/edit/Demo1">
      <template #tip>
        <!--自定义编辑模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateEdit')">
          <div>可编辑模板，使用插槽 <ApiLink name="column" prop="edit" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/edit/Demo2">
      <template #tip>
        <!--自定义编辑模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateEditD21')">
          <div>使用 JSX <ApiLink name="column" prop="edit" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
