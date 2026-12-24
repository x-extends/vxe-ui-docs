<template>
  <div>
    <CodeLight path="menu/template/title/Demo1">
      <template #tip>
        <!--自定义菜单标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuTemplateTitle')">
          <div>通过自定义插槽实现标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="menu/template/title/Demo2">
      <template #tip>
        <!--自定义单个菜单标题模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.menuTemplateTitleD21')">
          <div>通过自定义插槽实现单个菜单标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
