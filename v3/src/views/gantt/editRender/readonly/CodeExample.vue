<template>
  <div>
    <CodeLight path="gantt/editRender/readonly/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="切换编辑与只读">
          <div>通过 <ApiLink name="gantt" prop="edit-config" />.<ApiLink name="gantt" prop="enabled" /> 控制是否开启编辑模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
