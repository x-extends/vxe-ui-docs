<template>
  <div>
    <CodeLight path="scrollbar/scrollTo/Demo1">
      <template #tip>
        <!--手动滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarScrollTo')">
          <div>通过调用 <ApiLink name="scrollbar" prop="scrollTo" /> 方法来将滚动条滚动到指定位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
