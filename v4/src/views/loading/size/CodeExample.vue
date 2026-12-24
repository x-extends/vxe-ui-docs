<template>
  <div>
    <CodeLight path="loading/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingSize')">
          <div>通过 <ApiLink name="loading" prop="size" /> 设置尺寸大小，支持 xlarge、large、medium、small、mini，未设置时使用默认尺寸，示例中配合 <ApiLink name="loading" prop="show-icon" /> 为 false 演示各尺寸下的加载动画大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
