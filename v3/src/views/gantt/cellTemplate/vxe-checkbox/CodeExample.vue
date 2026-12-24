<template>
  <div>
    <CodeLight path="gantt/cellTemplate/vxe-checkbox/Demo1">
      <template #tip>
        <!--VxeCheckbox 复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellTemplateVxeCheckbox')">
          <div>查看 <ApiLink name="checkbox" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cellTemplate/vxe-checkbox/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellTemplateVxeCheckboxD21')">
          <div>在列配置 <ApiLink name="column" prop="slots" /> 中使用 JSX 方式渲染自定义单元格模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
