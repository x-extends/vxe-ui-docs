<template>
  <div>
    <CodeLight path="tree-select/line/showLine/Demo1">
      <template #tip>
        <!--连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectLineShowLine')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="show-line" /> 启用连接线</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/line/showLine/Demo2">
      <template #tip>
        <!--单选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectLineShowLineD21')">
          <div>通过 <ApiLink name="tree-select" prop="show-radio" /> 开启单选框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/line/showLine/Demo3">
      <template #tip>
        <!--复选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectLineShowLineD31')">
          <div>通过 <ApiLink name="tree-select" prop="show-checkbox" /> 开启复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
