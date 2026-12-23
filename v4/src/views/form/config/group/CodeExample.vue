<template>
  <div>
    <CodeLight path="form/config/group/Demo1">
      <template #tip>
        <!--分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigGroup')">
          <div>实现分组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/group/Demo2">
      <template #tip>
        <!--实现分行/分列-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigGroupD21')">
          <div>演示 <ApiLink name="form" /> 的分行/分列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
