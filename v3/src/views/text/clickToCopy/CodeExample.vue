<template>
  <div>
    <CodeLight path="text/clickToCopy/Demo1">
      <template #tip>
        <!--点击复制内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textClickToCopy')">
          <div>通过 <ApiLink name="text" prop="click-to-copy" /> 启用点击图标后可以将内容复制到剪贴板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo2">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.textClickToCopyD21')">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="icon" /> 自定义复制功能的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo3">
      <template #tip>
        <!--图标位置-->
        <vxe-tip status="primary" :title="$t('app.compTips.textClickToCopyD31')">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="layout" /> 设置复制图标位置显示在右边</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo4">
      <template #tip>
        <!--按钮状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.textClickToCopyD41')">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="status" /> 设置按钮状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo5">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.textClickToCopyD51')">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="trigger" /> 设置单击还是双击触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
