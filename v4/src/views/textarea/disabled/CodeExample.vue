<template>
  <div>
    <CodeLight path="textarea/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaDisabled')">
          <div>通过 <ApiLink name="textarea" prop="disabled" /> 设置为禁用状态，该模式下会保持输入框并显示禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
