<template>
  <div>
    <CodeLight path="modal/confirm/manual/Demo1">
      <template #tip>
        <!--手动关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalConfirmManual')">
          <div>通过给确认框设置 id 来控制。对于某些场景，当确认框弹出后，由于禁止了用户操作关闭，可以手动调用关闭。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
