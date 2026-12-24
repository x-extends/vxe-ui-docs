<template>
  <div>
    <CodeLight path="modal/modal/titleBg/Demo1">
      <template #tip>
        <!--标题背景-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalTitleBg')">
          <div>可以通过 <ApiLink name="modal" prop="show-title-background" /> 来设置是否显示标题背景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
