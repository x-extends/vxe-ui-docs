<template>
  <div>
    <CodeLight path="rate/showText/Demo1">
      <template #tip>
        <!--显示分数文本-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateShowText')">
          <div>通过 <ApiLink name="rate" prop="show-text" /> 显示当前分数文本</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="rate/showText/Demo2">
      <template #tip>
        <!--自定义文本-->
        <vxe-tip status="primary" :title="$t('app.compTips.rateShowTextD21')">
          <div>通过 <ApiLink name="rate" prop="format-method" /> 自定义分数文本内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
