<template>
  <div>
    <CodeLight path="splitter/config/actionConfig/Demo1">
      <template #tip>
        <!--显示隐藏折叠按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterConfigActionConfig')">
          <div>灵活的组合布局，方便组合成任意的可折叠面板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/config/actionConfig/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterConfigActionConfigD21')">
          <div>演示 <ApiLink name="splitter" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
