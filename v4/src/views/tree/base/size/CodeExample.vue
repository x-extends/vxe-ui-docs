<template>
  <div>
    <CodeLight path="tree/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseSize')">
          <div>默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo2">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseSizeD21')">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 medium</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo3">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseSizeD31')">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 small</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo4">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseSizeD41')">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 mini</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo5">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseSizeD51')">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 xlarge</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/base/size/Demo6">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeBaseSizeD61')">
          <div>设置 <ApiLink name="tree" prop="size" /> 为 large</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
