<template>
  <div>
    <CodeLight path="image-preview/base/Demo1" preview-path="/resource/docsImg/image_preview_full.gif">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imagePreviewBase')">
          <div>通过 VxeUI.previewImage 打开图片预览，通过 <ApiLink name="image-preview" prop="url-list" /> 传入字符串数组，activeIndex 指定初始位置（对应 <ApiLink name="image-preview" prop="model-value" />），切换和旋转会触发 <ApiLink name="image-preview" prop="change" /> 与 <ApiLink name="image-preview" prop="rotate" /> 事件</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | ArrowUp ↑ | 放大图片 |
            | Shift + ArrowUp ↑ | 向上移动图片 |
            | ArrowDown ↓ | 缩小图片 |
            | Shift + ArrowDown ↓ | 向下移动图片 |
            | ArrowLeft ← | 切换上一张图片 |
            | Shift + ArrowLeft ← | 向左移动图片 |
            | ArrowRight → | 切换下一张图片 |
            | Shift + ArrowRight → | 向右移动图片 |
            | Ctrl + P | 打印图片 |
            | Ctrl + R | 顺时针旋转图片 |
            | Ctrl + Shift + R | 逆时针旋转图片 |
            | Esc | 关闭图片预览 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="image-preview/base/Demo2">
      <template #tip>
        <!--对象数组-->
        <vxe-tip status="primary" :title="$t('app.compTips.imagePreviewBaseD21')">
          <div>通过 <ApiLink name="image-preview" prop="url-list" /> 传入对象数组格式，默认按 <ApiLink name="image-preview" prop="url-field" /> 指定的字段取图片链接</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image-preview/base/Demo3">
      <template #tip>
        <!--自定义字段名-->
        <vxe-tip status="primary" :title="$t('app.compTips.imagePreviewBaseD31')">
          <div>通过 <ApiLink name="image-preview" prop="url-field" /> 自定义图片链接的字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
