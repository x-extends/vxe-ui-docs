<template>
  <div>
    <CodeLight path="form/config/padding/Demo1">
      <template #tip>
        <!--边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigPadding')">
          <div>去掉边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/padding/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigPaddingD21')">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
