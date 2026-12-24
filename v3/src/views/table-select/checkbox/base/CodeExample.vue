<template>
  <div>
    <CodeLight path="table-select/checkbox/base/Demo1">
      <template #tip>
        <!--显示复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectCheckboxBase')">
          <div>演示 <ApiLink name="table-select" /> 的复选框</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSelectCheckboxBaseD12')">
          <div>需要注意，value 值不能包含逗号，逗号属于分割值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
