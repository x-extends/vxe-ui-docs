<template>
  <div>
    <CodeLight path="gantt/colResizable/minWidth/Demo1">
      <template #tip>
        <!--限制拖拽最小列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttColResizableMinWidth')">
          <div>通过 <ApiLink name="gantt" prop="resizable-config" />.<ApiLink name="gantt" prop="minWidth" /> 自定义最小列宽的限制，默认是继承 column.<ApiLink name="column" prop="min-width" /> 限制，当需要脱离列限制时就有用了</div>
        </vxe-tip>
        <!--重要提醒-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttColResizableMinWidthD12')">
          <div>该功能虽然可以突破列限制，但是会失去部分功能的支持，建议通过列 <ApiLink name="column" prop="min-width" /> 来设置而不是 <ApiLink name="gantt" prop="resizable-config" />.<ApiLink name="gantt" prop="minWidth" /> 来突破限制，该功能作为特殊场景使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
