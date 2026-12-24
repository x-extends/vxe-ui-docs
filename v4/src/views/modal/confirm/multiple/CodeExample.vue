<template>
  <div>
    <CodeLight path="modal/confirm/multiple/Demo1">
      <template #tip>
        <!--弹出多个-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalConfirmMultiple')">
          <div>通过 mask 关闭遮罩层和 lockView 设置不锁视图可以实现同一时刻弹出多个确认框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/confirm/multiple/Demo2">
      <template #tip>
        <!--唯一弹框-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalConfirmMultipleD21')">
          <div>唯一弹框，通过设置 id 来实现唯一，当 id 相同时，同一时刻只会弹出一个。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
