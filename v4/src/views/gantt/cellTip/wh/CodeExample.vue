<template>
  <div>
    <CodeLight path="gantt/cellTip/wh/Demo1">
      <template #tip>
        <!--自定义宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellTipWh')">
          <div>当内容很多时，还可以通过 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="width" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="height" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxWidth" />、<ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="maxHeight" /> 设置容器宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cellTip/wh/Demo2">
      <template #tip>
        <!--自定义宽高-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellTipWhD21')">
          <div>原生滚动条搭配工具提示框可能样式会不一致，可以通过 <ApiLink name="gantt" prop="use-scrollbar" /> 启用虚拟滚动条完美显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
