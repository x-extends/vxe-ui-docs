<template>
  <div>
    <CodeLight path="badge/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeBase')">
          <div>通过 <ApiLink name="badge" prop="content" /> 设置徽章内容，通过 <ApiLink name="badge" prop="count" /> 设置数量，数量显示在内容右上角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="badge/base/Demo2">
      <template #tip>
        <!--最大值-->
        <vxe-tip status="primary" :title="$t('app.compTips.badgeBaseD21')">
          <div>通过 content 设置内容，通过 count 设置数量，数量超过 <ApiLink name="badge" prop="max" /> 指定的最大值时显示最大值加号，未设置时默认按 99 处理；示例中第一个徽章显示 99+，第二个徽章设置 max 为 10，显示 10+</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
