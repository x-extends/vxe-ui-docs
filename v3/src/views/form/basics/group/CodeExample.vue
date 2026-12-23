<template>
  <div>
    <CodeLight path="form/basics/group/Demo1">
      <template #tip>
        <!--分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsGroup')">
          <div>实现分组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/group/Demo2">
      <template #tip>
        <!--实现分行/分列-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsGroupD21')">
          <div>演示 <ApiLink name="form" /> 的实现分行/分列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
