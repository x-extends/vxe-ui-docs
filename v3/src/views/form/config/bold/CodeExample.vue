<template>
  <div>
    <CodeLight path="form/config/bold/Demo1">
      <template #tip>
        <!--标题加粗-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigBold')">
          <div>演示 <ApiLink name="form" /> 的标题加粗</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/bold/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigBoldD21')">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
