<template>
  <div>
    <CodeLight path="tree-select/base/fullLabel/Demo1">
      <template #tip>
        <!--显示完整路径-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseFullLabel')">
          <div>通过设置 <ApiLink name="tree-select" prop="show-full-label" /> 显示为哦完整路径的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
