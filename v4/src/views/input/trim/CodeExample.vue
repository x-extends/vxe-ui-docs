<template>
  <div>
    <CodeLight path="input/trim/Demo1">
      <template #tip>
        <!--自动去掉左右空格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputTrim')">
          <div>通过 <ApiLink name="input" prop="trim" /> 启用输入文本后自动去掉左右空格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
