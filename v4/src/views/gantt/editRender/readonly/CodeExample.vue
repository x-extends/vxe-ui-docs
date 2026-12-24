<template>
  <div>
    <CodeLight path="gantt/editRender/readonly/Demo1">
      <template #tip>
        <!--切换编辑与只读-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditRenderReadonly')">
          <div>通过 <ApiLink name="gantt" prop="edit-config" />.<ApiLink name="gantt" prop="enabled" /> 控制是否开启编辑模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
