<template>
  <div>
    <CodeLight path="modal/modal/lockView/Demo1">
      <template #tip>
        <!--锁定页面操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalLockView')">
          <div>默认窗口弹出后是锁页面的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/lockView/Demo2">
      <template #tip>
        <!--不锁定页面视图-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalLockViewD21')">
          <div>设置不锁定页面视图，同时配合 mask 关闭后将可以同时操作页面</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
