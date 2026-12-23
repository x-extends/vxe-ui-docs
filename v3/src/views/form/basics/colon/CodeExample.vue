<template>
  <div>
    <CodeLight path="form/basics/colon/Demo1">
      <template #tip>
        <!--标题冒号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsColon')">
          <div>演示 <ApiLink name="form" /> 的标题冒号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/colon/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsColonD21')">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
