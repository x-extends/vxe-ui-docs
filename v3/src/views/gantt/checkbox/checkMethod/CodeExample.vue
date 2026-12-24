<template>
  <div>
    <CodeLight path="gantt/checkbox/checkMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxCheckMethod')">
          <div>通过 <ApiLink name="gantt" prop="checkMethod" /> 方法控制 checkbox 是否允许用户手动勾选，如果被禁用，可以调用 <ApiLink name="table" prop="setCheckboxRow" /> 方法手动设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/checkbox/checkMethod/Demo2">
      <template #tip>
        <!--树结构复选框的禁用-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCheckboxCheckMethodD21')">
          <div>树结构下通过 <ApiLink name="gantt" prop="checkMethod" /> 禁用部分节点的复选框</div>
        </vxe-tip>
        <!--禁用注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttCheckboxCheckMethodD22')">
          <div>需要注意当树形结构禁用复选框时，如果被禁用了父节点，那么就会失去联动能力</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
