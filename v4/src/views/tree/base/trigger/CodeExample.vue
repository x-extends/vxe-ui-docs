<template>
  <div>
    <CodeLight path="tree/base/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseTrigger')">
          <div>默认点击展开按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/trigger/Demo2">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseTriggerD21')">
          <div>通过 <ApiLink name="tree" prop="trigger" /> 设置为点击行展开模式，点击节点行即可展开或收起节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
