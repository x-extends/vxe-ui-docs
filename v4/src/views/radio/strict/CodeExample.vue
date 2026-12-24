<template>
  <div>
    <CodeLight path="radio/strict/Demo1">
      <template #tip>
        <!--允许取消-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioStrict')">
          <div>支持取消，如果为选择状态，再次点击则取消</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="radio/strict/Demo2">
      <template #tip>
        <!--图标按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.radioStrictD21')">
          <div>通过 <ApiLink name="radio-group" prop="strict" /> 设置严格匹配</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
