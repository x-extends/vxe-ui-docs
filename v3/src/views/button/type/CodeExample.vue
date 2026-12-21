<template>
  <div>
    <CodeLight path="button/type/Demo1">
      <template #tip>
        <!--表单按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonType')">
          <div><ApiLink name="button" prop="type" /> 参数为 submit、reset 时按钮作为表单按钮，点击会触发表单的提交、重置事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
