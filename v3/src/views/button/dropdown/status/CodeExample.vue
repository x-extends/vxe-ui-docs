<template>
  <div>
    <CodeLight path="button/dropdown/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownStatus')">
          <div>演示 <ApiLink name="button" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/status/Demo2">
      <template #tip>
        <!--文本按钮的状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownStatusD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
