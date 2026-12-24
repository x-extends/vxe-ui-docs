<template>
  <div>
    <CodeLight path="gantt/cellTip/showAll/Demo1">
      <template #tip>
        <!--自定义单元格提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellTipShowAll')">
          <div>可以通过 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="showAll" /> 显示全局单元格提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
