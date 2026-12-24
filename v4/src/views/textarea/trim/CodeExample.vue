<template>
  <div>
    <CodeLight path="textarea/trim/Demo1">
      <template #tip>
        <!--自动去掉左右空格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaTrim')">
          <div>通过 <ApiLink name="textarea" prop="trim" /> 启用输入文本后自动去掉左右空格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
