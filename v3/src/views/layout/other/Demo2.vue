<template>
  <div class="page-wrapper">
    <vxe-layout-container vertical>
      <vxe-layout-body class="bg3" show-backtop>
        <template #backtop-top>
          <vxe-button icon="vxe-icon-wechat"></vxe-button>
        </template>
        <template #backtop-bottom>
          <vxe-button icon="vxe-icon-wechat"></vxe-button>
        </template>
        <div style="height: 400px">内容</div>
        <div style="height: 400px">内容</div>
      </vxe-layout-body>
    </vxe-layout-container>
  </div>
</template>

<style lang="scss" scoped>
.page-wrapper {
  height: 300px;
}
.bg3 {
  background-color: #dfedfb;
}
</style>
