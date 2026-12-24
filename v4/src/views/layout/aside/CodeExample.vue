<template>
  <div>
    <CodeLight path="layout/aside/Demo1">
      <template #tip>
        <!--侧边栏，内容区滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutAside')">
          <div>左侧区显示滚动条、内容区滚动条，通过 <ApiLink name="layout-aside" prop="collapsed" /> 控制左侧区折叠，<ApiLink name="layout-aside" prop="loading" /> 显示加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="layout/aside/Demo2">
      <template #tip>
        <!--自定义宽度与折叠动画-->
        <vxe-tip status="primary" :title="$t('app.compTips.layoutAsideD21')">
          <div>通过 <ApiLink name="layout-aside" prop="width" /> 与 <ApiLink name="layout-aside" prop="collapse-width" /> 自定义宽度与折叠后宽度，<ApiLink name="layout-aside" prop="collapse-config" />.<ApiLink name="layout-aside" prop="animation" /> 控制是否显示折叠动画</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
