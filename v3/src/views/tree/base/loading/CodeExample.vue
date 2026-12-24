<template>
  <div>
    <CodeLight path="tree/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseLoading')">
          <div>通过 <ApiLink name="tree" prop="loading" /> 设置树的加载中状态，数据加载完成前会显示加载效果，示例中 3 秒后加载完成</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/loading/Demo2">
      <template #tip>
        <!--加载配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseLoadingD21')">
          <div>通过 <ApiLink name="tree" prop="loading-config" />.<ApiLink name="tree" prop="icon" /> 修改加载中图标，通过 <ApiLink name="tree" prop="loading-config" />.<ApiLink name="tree" prop="text" /> 修改加载中文字，示例中 7 秒后加载完成</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/loading/Demo3">
      <template #tip>
        <!--加载中插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseLoadingD31')">
          <div>通过 loading 插槽自定义加载中的显示内容，示例中使用了图片与文字提示，10 秒后加载完成</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
