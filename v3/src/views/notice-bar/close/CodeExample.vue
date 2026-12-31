<template>
  <div>
    <CodeLight path="notice-bar/close/Demo1">
      <template #tip>
        <!--关闭按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarClose')">
          <div>通过 <ApiLink name="notice-bar" prop="show-close" /> 显示关闭按钮，点击后隐藏并触发 <code>close</code> 事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
