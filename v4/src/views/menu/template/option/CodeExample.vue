<template>
  <div>
    <CodeLight path="menu/template/option/Demo1">
      <template #tip>
        <!--自定义菜单项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuTemplateOption')">
          <div>通过自定义插槽实现菜单项模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="menu/template/option/Demo2">
      <template #tip>
        <!--自定义单个菜单项插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.menuTemplateOptionD21')">
          <div>通过自定义插槽实现单个菜单项内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
