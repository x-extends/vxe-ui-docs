<template>
  <div>
    <CodeLight path="scrollbar/autoHide/Demo1">
      <template #tip>
        <!--自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarAutoHide')">
          <div>通过 <ApiLink name="scrollbar" prop="autoHide" /> 设置设置滚动条自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
