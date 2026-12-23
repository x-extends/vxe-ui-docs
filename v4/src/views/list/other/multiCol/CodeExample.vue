<template>
  <div>
    <CodeLight path="list/other/multiCol/Demo1">
      <template #tip>
        <!--实现栅格化列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listOtherListMultiCol')">
          <div>将一个列表的每一行按指定元素数量来显示，示例中先将数据按指定数量分组，再通过 CSS 设置每行显示 2～5 格，可以点击按钮切换格数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
