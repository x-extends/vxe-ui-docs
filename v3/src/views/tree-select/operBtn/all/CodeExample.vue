<template>
  <div>
    <CodeLight path="tree-select/operBtn/all/Demo1">
      <template #tip>
        <!--展开收起按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectOperBtnAll')">
          <div>通过 <ApiLink name="tree-select" prop="show-expand-button" /> 启用展开与收起按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
