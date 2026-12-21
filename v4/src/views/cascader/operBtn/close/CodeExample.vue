<template>
  <div>
    <CodeLight path="cascader/operBtn/close/Demo1">
      <template #tip>
        <!--关闭按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderOperBtnClose')">
          <div>通过设置 <ApiLink name="cascader" prop="show-close-button" /> 是否显示关闭按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
