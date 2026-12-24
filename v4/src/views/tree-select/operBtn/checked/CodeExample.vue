<template>
  <div>
    <CodeLight path="tree-select/operBtn/checked/Demo1">
      <template #tip>
        <!--多选按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectOperBtnChecked')">
          <div>通过 <ApiLink name="tree-select" prop="show-checked-button" /> 启用全选按钮、<ApiLink name="tree-select" prop="show-clear-button" /> 清除按钮、<ApiLink name="tree-select" prop="show-close-button" />关闭按钮等</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/operBtn/checked/Demo2">
      <template #tip>
        <!--自动关闭-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectOperBtnCheckedD21')">
          <div>通过 <ApiLink name="tree-select" prop="checked-closable" />, <ApiLink name="tree-select" prop="clear-closable" /> 设置点击操作按钮后自动关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
