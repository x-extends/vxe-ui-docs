<template>
  <div>
    <CodeLight path="list/scroll/scrollTo/Demo1">
      <template #tip>
        <!--滚动到指定位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollScrollTo')">
          <div>可以通过调用 <ApiLink name="list" prop="scrollTo" /> 方法将滚动条滚动到指定的像素位置，示例中通过按钮滚动到列表的顶部、中间和底部</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
