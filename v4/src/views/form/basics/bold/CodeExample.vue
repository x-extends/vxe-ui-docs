<template>
  <div>
    <CodeLight path="form/basics/bold/Demo1">
      <template #tip>
        <!--标题加粗-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsBold')">
          <div>通过 <ApiLink name="form" prop="title-bold" /> 设置标题加粗</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/bold/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsBoldD21')">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
