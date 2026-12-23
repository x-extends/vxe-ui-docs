<template>
  <div>
    <CodeLight path="gantt/editRender/enabled/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="启用编辑">
          <div>通过 <ApiLink name="gantt" prop="editRender" />.<ApiLink name="gantt" prop="enabled" /> 方式禁用控件，实现表格编辑中对列的权限控制</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/editRender/enabled/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="启用与关闭">
          <div>通过 <ApiLink name="gantt" prop="edit-config" />.<ApiLink name="gantt" prop="enabled" /> 整个表格禁用编剧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
