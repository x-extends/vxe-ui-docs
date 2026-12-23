<template>
  <div>
    <CodeLight path="form/basics/padding/Demo1">
      <template #tip>
        <!--边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsPadding')">
          <div>去掉边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/padding/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsPaddingD21')">
          <div>通过 <ApiLink name="form" prop="padding" /> 设置内边距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
