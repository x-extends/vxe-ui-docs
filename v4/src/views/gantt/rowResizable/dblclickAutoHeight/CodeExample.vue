<template>
  <div>
    <CodeLight path="gantt/rowResizable/dblclickAutoHeight/Demo1" preview-path="/resource/docsImg/table_row_resizable_dblclick_auto_height.gif">
      <template #tip>
        <!--双击自适应行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowResizableDblclickAutoHeight')">
          <div>通过 <ApiLink name="gantt" prop="resizable-config" />.<ApiLink name="gantt" prop="isDblclickAutoHeight" /> 启用双击自适应行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
