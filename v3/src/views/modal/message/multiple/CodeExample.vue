<template>
  <div>
    <CodeLight path="modal/message/multiple/Demo1">
      <template #tip>
        <!--唯一-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalMessageMultiple')">
          <div>唯一消息框，通过设置 id 来实现唯一，当 id 相同时，同一时刻只会弹出一个。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
