<template>
  <div>
    <CodeLight path="menu/template/icon/Demo1">
      <template #tip>
        <!--自定义菜单图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuTemplateIcon')">
          <div>通过自定义插槽实现图标模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="menu/template/icon/Demo2">
      <template #tip>
        <!--自定义单个图标插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.menuTemplateIconD21')">
          <div>通过自定义插槽实现单个图标内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
