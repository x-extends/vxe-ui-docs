<template>
  <div>
    <CodeLight path="gantt/colResizable/dblclickAutoWidth/Demo1" preview-path="/resource/docsImg/table_col_resizable_dblclick_auto_width.gif">
      <template #tip>
        <!--双击自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttColResizableDblclickAutoWidth')">
          <div>通过 <ApiLink name="gantt" prop="resizable-config" />.<ApiLink name="gantt" prop="isDblclickAutoWidth" /> 启用双击自适应列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
