<template>
  <div>
    <CodeLight path="drawer/maskClosable/Demo1">
      <template #tip>
        <!--点击遮罩层自动关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerMaskClosable')">
          <div>通过 <ApiLink name="drawer" prop="mask-closable" /> 设置点击遮罩关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
