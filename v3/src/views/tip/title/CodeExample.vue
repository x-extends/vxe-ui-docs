<template>
  <div>
    <CodeLight path="tip/title/Demo1">
      <template #tip>
        <!--带标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tipTitle')">
          <div>用于在页面中显示各种提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
