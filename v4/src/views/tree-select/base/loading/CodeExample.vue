<template>
  <div>
    <CodeLight path="tree-select/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseLoading')">
          <div>按钮加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/base/loading/Demo2">
      <template #tip>
        <!--树加载中-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectBaseLoadingD21')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" /> 设置树形配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
