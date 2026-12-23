<template>
  <div>
    <CodeLight path="form/basics/children/Demo1">
      <template #tip>
        <!--分行/分列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsChildren')">
          <div>分行/分列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/children/Demo2">
      <template #tip>
        <!--带边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsChildrenD21')">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
