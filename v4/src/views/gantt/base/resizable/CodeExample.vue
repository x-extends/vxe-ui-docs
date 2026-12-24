<template>
  <div>
    <CodeLight path="gantt/base/resizable/Demo1">
      <template #tip>
        <!--拖拽调整列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseResizable')">
          <div>通过设置 <ApiLink name="gantt" prop="column-config" />.<ApiLink name="gantt" prop="resizable" /> 属性启用列宽拖动功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/resizable/Demo2">
      <template #tip>
        <!--横向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseResizableD21')">
          <div>列宽拖动调整后超出容器宽度时会出现横向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
