<template>
  <div>
    <CodeLight path="button/dropdown/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownTrigger')">
          <div>Hover 方式触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/trigger/Demo2">
      <template #tip>
        <!--点击触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownTriggerD21')">
          <div>通过 <ApiLink name="button" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/trigger/Demo3">
      <template #tip>
        <!--手动触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownTriggerD31')">
          <div>通过 <ApiLink name="button" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
