<template>
  <div>
    <CodeLight path="cascader/other/region/Demo1">
      <template #tip>
        <!--省市区-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderOtherRegion')">
          <div>演示 <ApiLink name="cascader" /> 的省市区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="cascader/other/region/Demo2">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compTips.cascaderOtherRegionD21')">
          <div>通过 <ApiLink name="cascader" prop="multiple" /> 开启多选模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
