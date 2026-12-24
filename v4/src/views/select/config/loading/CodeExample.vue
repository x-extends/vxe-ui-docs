<template>
  <div>
    <CodeLight path="select/config/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigLoading')">
          <div>当下拉框数据异步获取时，可以设置为加载中状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
