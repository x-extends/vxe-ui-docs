<template>
  <div>
    <CodeLight path="tree/base/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseIcon')">
          <div>通过 <ApiLink name="tree" prop="icon-open" />、<ApiLink name="tree" prop="icon-close" /> 自定义展开与收起状态的图标，示例中分别设置为减号与加号图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/icon/Demo2">
      <template #tip>
        <!--自定义标题图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseIconD21')">
          <div>通过 <ApiLink name="tree" prop="icon-open" />、<ApiLink name="tree" prop="icon-close" /> 自定义展开与收起状态的图标，通过 title 插槽自定义节点标题的显示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
