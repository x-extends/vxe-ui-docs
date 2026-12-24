<template>
  <div>
    <CodeLight path="gantt/template/tooltip/Demo1">
      <template #tip>
        <!--自定义单元格提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateTooltip')">
          <div>单元格文本溢出提示模板，使用 header-tooltip、tooltip、footer-tooltip 插槽来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/tooltip/Demo2">
      <template #tip>
        <!--自定义单元格提示模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateTooltipD21')">
          <div>当内容很多时，还可以通过 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="width" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="height" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxWidth" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxHeight" /> 设置容器宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
