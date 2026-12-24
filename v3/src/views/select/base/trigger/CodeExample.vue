<template>
  <div>
    <CodeLight path="select/base/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseTrigger')">
          <div>通过 <ApiLink name="select" prop="popup-config" />.<ApiLink name="select" prop="trigger" /> 来设置下拉面板的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/trigger/Demo2">
      <template #tip>
        <!--设置为点击图标触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectBaseTriggerD21')">
          <div>演示 <ApiLink name="select" /> 的设置为点击图标触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/trigger/Demo3">
      <template #tip>
        <!--设置为手动触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectBaseTriggerD31')">
          <div>演示 <ApiLink name="select" /> 的设置为手动触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
