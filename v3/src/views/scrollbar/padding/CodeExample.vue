<template>
  <div>
    <CodeLight path="scrollbar/padding/Demo1">
      <template #tip>
        <!--边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarPadding')">
          <div>通过 <ApiLink name="scrollbar" prop="padding" /> 设置滚动条是否占用内边距，用于控制滚动条是否悬浮在内容之上</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
