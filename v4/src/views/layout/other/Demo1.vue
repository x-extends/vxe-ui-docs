<template>
  <div class="page-wrapper">
    <vxe-layout-container>
      <vxe-layout-aside class="bg2" padding>
        <div style="height: 400px">菜单</div>
        <div style="height: 400px">菜单</div>
      </vxe-layout-aside>

      <vxe-layout-container vertical>
        <vxe-layout-body class="bg3" padding>
          <div style="height: 400px">内容</div>
          <div style="height: 400px">内容</div>
        </vxe-layout-body>
      </vxe-layout-container>
    </vxe-layout-container>
  </div>
</template>

<style lang="scss" scoped>
.page-wrapper {
  height: 300px;
}
.bg2 {
  background-color: #c0dcf7;
}
.bg3 {
  background-color: #dfedfb;
}
</style>
