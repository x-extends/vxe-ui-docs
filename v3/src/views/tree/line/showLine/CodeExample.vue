<template>
  <div>
    <CodeLight path="tree/line/showLine/Demo1">
      <template #tip>
        <!--连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLineShowLine')">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 启用连接线</div>
          <div>通过 <ApiLink name="tree" prop="line-config" />.<ApiLink name="tree" prop="showRootLine" /> 控制是否显示根节点线</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/line/showLine/Demo2">
      <template #tip>
        <!--单选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeLineShowLineD21')">
          <div>通过 <ApiLink name="tree" prop="show-radio" /> 显示单选框，配合 <ApiLink name="tree" prop="show-line" /> 显示连接线</div>
          <div>同时通过 <ApiLink name="tree" prop="icon-open" />、<ApiLink name="tree" prop="icon-close" /> 自定义展开与收起状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/line/showLine/Demo3">
      <template #tip>
        <!--复选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeLineShowLineD31')">
          <div>通过 <ApiLink name="tree" prop="show-checkbox" /> 显示复选框，配合 <ApiLink name="tree" prop="show-line" /> 显示连接线</div>
          <div>同时通过 <ApiLink name="tree" prop="icon-open" />、<ApiLink name="tree" prop="icon-close" /> 自定义展开与收起状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
