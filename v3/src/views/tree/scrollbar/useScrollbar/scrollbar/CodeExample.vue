<template>
  <div>
    <CodeLight path="tree/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollbarUseScrollbarScrollbar')">
          <div>默认使用原生滚动条，开启 <ApiLink name="tree" prop="use-scrollbar" /> 后会使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/scrollbar/useScrollbar/scrollbar/Demo2">
      <template #tip>
        <!--是否显示滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeScrollbarUseScrollbarScrollbarD21')">
          <div>通过 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="visible" /> 来禁用滚动条，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
