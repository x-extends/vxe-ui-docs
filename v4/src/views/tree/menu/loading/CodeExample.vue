<template>
  <div>
    <CodeLight path="tree/menu/loading/Demo1" preview-path="/resource/docsImg/tree_menu_loading.gif">
      <template #tip>
        <!--异步加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeMenuLoading')">
          <div>通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="options" />.<ApiLink name="tree" prop="loading" /> 来配置是否加载中，示例中通过 <ApiLink name="tree" prop="menu-config" />.<ApiLink name="tree" prop="visibleMethod" /> 模拟后端异步返回</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
