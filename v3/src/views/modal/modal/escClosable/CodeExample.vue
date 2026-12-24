<template>
  <div>
    <CodeLight path="modal/modal/escClosable/Demo1">
      <template #tip>
        <!--按 Esc 键可关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalEscClosable')">
          <div>可以通过设置 <ApiLink name="modal" prop="esc-closable" /> 参数启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/escClosable/Demo2">
      <template #tip>
        <!--Esc 键关闭-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalEscClosableD21')">
          <div>当同时存在多个窗口时，按 Esc 键后会按照层级的先后顺序逐个关闭，最顶级先关闭。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
