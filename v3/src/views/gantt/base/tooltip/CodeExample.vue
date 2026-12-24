<template>
  <div>
    <CodeLight path="gantt/base/tooltip/Demo1">
      <template #tip>
        <!--文本提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseTooltip')">
          <div>通过 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="showAll" /> 开启全表工具提示，还可以配合 <ApiLink name="gantt" prop="contentMethod" /> 方法重写默认的提示内容，显示逻辑完全自定义控制，可以返回 null 使用默认的提示消息</div>
          <div>还可以设置 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="enterable" /> 允许鼠标进入 tooltip 中</div>
          <div>如果需要更灵活的展示，还可以使用<vxe-link status="primary" :router-link="{name: 'ComponentGanttTemplateTooltip'}">自定义提示插槽模板</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/tooltip/Demo2">
      <template #tip>
        <!--文本提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseTooltipD21')">
          <div>当内容很多时，还可以通过 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="width" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="height" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxWidth" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxHeight" /> 设置容器宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
