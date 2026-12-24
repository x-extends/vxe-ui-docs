<template>
  <div>
    <CodeLight path="tree/radio/defaultSelect/Demo1">
      <template #tip>
        <!--默认选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioDefaultSelect')">
          <div>通过 <ApiLink name="tree" prop="check-node-key" /> 指定默认选中的节点主键，示例中模拟后端接口返回数据后自动选中了节点3</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeRadioDefaultSelectD12')">
          <div>需要注意默认行为只会触发一次，如果需要每次选中，可以配合 <ApiLink name="tree" prop="setRadioNode" />、<ApiLink name="tree" prop="setRadioNodeId" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
