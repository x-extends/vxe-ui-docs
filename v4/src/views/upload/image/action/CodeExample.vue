<template>
  <div>
    <CodeLight path="upload/image/action/Demo1">
      <template #tip>
        <!--自定义操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageAction')">
          <div>当需要给图片列表增加额外操作按钮时，通过 <ApiLink name="upload" prop="action" /> 插槽来自定义右侧按钮模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
