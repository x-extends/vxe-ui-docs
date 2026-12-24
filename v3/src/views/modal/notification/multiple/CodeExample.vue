<template>
  <div>
    <CodeLight path="modal/notification/multiple/Demo1">
      <template #tip>
        <!--唯一-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalNotificationMultiple')">
          <div>唯一通知框，通过设置 id 来实现唯一，当 id 相同时，同一时刻只会弹出一个。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
