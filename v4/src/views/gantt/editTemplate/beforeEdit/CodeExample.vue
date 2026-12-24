<template>
  <div>
    <CodeLight path="gantt/editTemplate/beforeEdit/Demo1">
      <template #tip>
        <!--阻止激活编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTemplateBeforeEdit')">
          <div>设置 <ApiLink name="gantt" prop="edit-config" /> 的 <ApiLink name="gantt" prop="beforeEditMethod" /> 方法判断单元格是否禁用，例如：限制第二行不允许编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/editTemplate/beforeEdit/Demo2">
      <template #tip>
        <!--行模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttEditTemplateBeforeEditD21')">
          <div>行模式下同样通过 <ApiLink name="gantt" prop="edit-config" />.<ApiLink name="gantt" prop="beforeEditMethod" /> 阻止激活编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
