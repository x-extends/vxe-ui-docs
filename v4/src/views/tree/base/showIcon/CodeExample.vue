<template>
  <div>
    <CodeLight path="tree/base/showIcon/Demo1">
      <template #tip>
        <!--隐藏图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseShowIcon')">
          <div>树的展开图标按钮可以通过 <ApiLink name="tree" prop="show-icon" /> 来全部显示或全部隐藏。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/showIcon/Demo2">
      <template #tip>
        <!--隐藏指定节点图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseShowIconD21')">
          <div>通过 <ApiLink name="tree" prop="visible-method" /> 来隐藏指定节点的树展开图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
