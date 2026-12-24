<template>
  <div>
    <CodeLight path="pulldown/transfer/Demo1">
      <template #tip>
        <!--元素挂载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownTransfer')">
          <div>通过 <ApiLink name="pulldown" prop="transfer" /> 将下拉面板插入 body 内，适用于容器内嵌到表格或弹窗中被遮挡的场景，示例中两个容器均设置了裁剪溢出，未开启挂载时面板会被裁剪，开启挂载后面板完整显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
