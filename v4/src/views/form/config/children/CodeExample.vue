<template>
  <div>
    <CodeLight path="form/config/children/Demo1">
      <template #tip>
        <!--分行/分列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigChildren')">
          <div>分行/分列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/children/Demo2">
      <template #tip>
        <!--带边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigChildrenD21')">
          <div>演示 <ApiLink name="form" /> 的带边框背景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
