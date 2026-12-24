<template>
  <div>
    <CodeLight path="modal/modal/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalBorder')">
          <div>可以通过 <ApiLink name="modal" prop="border" /> 来设置是否显示边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
