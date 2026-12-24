<template>
  <div>
    <CodeLight path="splitter/basics/actionConfig/Demo1">
      <template #tip>
        <!--显示隐藏折叠按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterBasicsActionConfig')">
          <div>灵活的组合布局，方便组合成任意的可折叠面板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/basics/actionConfig/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterBasicsActionConfigD21')">
          <div>通过 <ApiLink name="splitter" prop="action-config" /> 设置上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
