<template>
  <div>
    <CodeLight path="textarea/autosize/Demo1">
      <template #tip>
        <!--自适应高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaAutosize')">
          <div>可以<ApiLink name="textarea" prop="auto-size" /> 设置默认行高以及最大最小行高</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/autosize/Demo2">
      <template #tip>
        <!--最小2行最大6行高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaAutosizeD21')">
          <div>演示 <ApiLink name="textarea" /> 的最小2行最大6行高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
