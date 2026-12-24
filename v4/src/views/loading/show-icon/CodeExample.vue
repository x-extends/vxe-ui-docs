<template>
  <div>
    <CodeLight path="loading/show-icon/Demo1">
      <template #tip>
        <!--显示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingShowIcon')">
          <div>通过 <ApiLink name="loading" prop="show-icon" /> 控制是否显示图标，设置为 false 时显示默认加载动画</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="loading/show-icon/Demo2">
      <template #tip>
        <!--隐藏图标并设置图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.loadingShowIconD21')">
          <div>设置 <ApiLink name="loading" prop="show-icon" /> 为 false 后即使设置了 <ApiLink name="loading" prop="icon" /> 也不显示图标，始终显示默认加载动画</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
