<template>
  <div>
    <CodeLight path="gantt/cellTip/mode/Demo1">
      <template #tip>
        <!--默认提示方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellTipMode')">
          <div>当使用想要切换默认的提示方式时就非常有用了，可以统一切换。</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttCellTipModeD12')">
          <div>表体提示默认由 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
          <div>表头提示默认由 <ApiLink name="gantt" prop="header-tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
          <div>表尾提示默认由 <ApiLink name="gantt" prop="footer-tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
