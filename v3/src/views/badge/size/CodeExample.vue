<template>
  <div>
    <CodeLight path="badge/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeSize')">
          <div>通过 content 和 count 设置徽章内容与数量，通过 <ApiLink name="badge" prop="size" /> 设置尺寸大小，示例中演示了 xlarge、large、medium、small、mini 五种尺寸，未设置时使用默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="badge/size/Demo2">
      <template #tip>
        <!--按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.badgeSizeD21')">
          <div>通过默认插槽在徽章内嵌套按钮，配合 <ApiLink name="badge" prop="size" /> 和 count 演示不同尺寸下的效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
