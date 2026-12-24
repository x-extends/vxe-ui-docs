<template>
  <div>
    <CodeLight path="result/extra/Demo1">
      <template #tip>
        <!--自定义操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.resultExtra')">
          <div>通过 extra 插槽自定义操作按钮区域，配合 <ApiLink name="result" prop="image-url" /> 设置结果图片，示例中放置了返回与刷新页面按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
