<template>
  <div>
    <CodeLight path="result/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.resultIcon')">
          <div>通过 <ApiLink name="result" prop="icon" /> 设置自定义图标类名，示例中使用错误圆形图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
