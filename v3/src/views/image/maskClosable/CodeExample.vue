<template>
  <div>
    <CodeLight path="image/maskClosable/Demo1">
      <template #tip>
        <!--点击遮罩层关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageMaskClosable')">
          <div>通过 <ApiLink name="image" prop="mask-closable" /> 设置点击遮罩关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
