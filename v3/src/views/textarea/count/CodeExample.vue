<template>
  <div>
    <CodeLight path="textarea/count/Demo1">
      <template #tip>
        <!--字数统计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaCount')">
          <div>演示 <ApiLink name="textarea" /> 的显示字数统计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/count/Demo2">
      <template #tip>
        <!--自定义字数计算-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaCountD21')">
          <div>通过 <ApiLink name="textarea" prop="count-method" /> 自定义字数计算逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/count/Demo3">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaCountD31')">
          <div>通过 <ApiLink name="textarea" prop="count-position" /> 自定义显示位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
