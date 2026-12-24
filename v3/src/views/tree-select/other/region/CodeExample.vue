<template>
  <div>
    <CodeLight path="tree-select/other/region/Demo1">
      <template #tip>
        <!--省市区-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectOtherRegion')">
          <div>演示 <ApiLink name="tree-select" /> 的省市区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/other/region/Demo2">
      <template #tip>
        <!--只能选择到最后一级-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectOtherRegionD21')">
          <div>演示 <ApiLink name="tree-select" /> 的只能选择到最后一级</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/other/region/Demo3">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectOtherRegionD31')">
          <div>通过 <ApiLink name="tree-select" prop="multiple" /> 开启多选模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
