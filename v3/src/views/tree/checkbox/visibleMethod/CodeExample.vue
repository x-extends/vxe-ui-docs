<template>
  <div>
    <CodeLight path="tree/checkbox/visibleMethod/Demo1">
      <template #tip>
        <!--显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxVisibleMethod')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="visibleMode" /> 设置复选框是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/visibleMethod/Demo2">
      <template #tip>
        <!--自定义方法-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeCheckboxVisibleMethodD21')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="visibleMethod" /> 自定义复选框是否显示，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
