<template>
  <div>
    <CodeLight path="button/dropdown/teleportTo/Demo1">
      <template #tip>
        <!--下拉面板挂载 Body-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownTeleportTo')">
          <div>通过 <ApiLink name="button" prop="transfer" /> 开启挂载到 Body</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/teleportTo/Demo2">
      <template #tip>
        <!--文本按钮挂载 Body-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownTeleportToD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="transfer" /> 开启挂载到 Body</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
