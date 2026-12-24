<template>
  <div>
    <CodeLight path="splitter/config/action/Demo1">
      <template #tip>
        <!--可折叠-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterConfigAction')">
          <div>通过 <ApiLink name="splitter" prop="action-config" />.<ApiLink name="splitter" prop="show-prev-button" /> 或 <ApiLink name="splitter" prop="action-config" />.<ApiLink name="splitter" prop="show-next-button" /> 设置指定面板是否显示折叠按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/config/action/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterConfigActionD21')">
          <div>演示 <ApiLink name="splitter" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
