<template>
  <div>
    <CodeLight path="gantt/cellRender/allEdit/Demo1">
      <template #tip>
        <!--实现全部单元格可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellRenderAllEdit')">
          <div>通过配置实现所有单元格可编辑，适用于需要整体录入的场景</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttCellRenderAllEditD12')">
          <div>适用数据量不超过几千上万行或者列不超过几十上百列的场景，渲染得越多就越卡顿，具体取决于数据量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
