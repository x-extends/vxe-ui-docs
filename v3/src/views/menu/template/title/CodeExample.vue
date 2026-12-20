<template>
  <div>
    <CodeLight path="menu/template/title/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义标题模板">
          <div>通过自定义插槽实现标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="menu/template/title/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义单个菜单标题模板">
          <div>通过自定义插槽实现单个菜单标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
