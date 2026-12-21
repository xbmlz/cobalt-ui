<script setup lang="ts">
import {
  TypographyLink,
  TypographyParagraph,
  TypographyText,
  TypographyTitle,
} from '@universe-ui/vue'
</script>

<template>
  <div class="typography-demo">
    <TypographyTitle :level="2">
      设计系统介绍
    </TypographyTitle>
    <TypographyParagraph type="secondary">
      通过统一的字体、颜色和间距规范，保持产品体验的一致性。
    </TypographyParagraph>
    <TypographyParagraph :ellipsis="{ rows: 2 }">
      这是一段用于演示多行省略的长文本：当内容超过两行时会在末尾截断，避免撑开卡片或列表布局。实际使用时可以通过展开操作查看完整内容。
    </TypographyParagraph>
    <div class="typography-demo__row">
      <TypographyText strong>
        强调文本
      </TypographyText>
      <TypographyText type="success">
        成功状态
      </TypographyText>
      <TypographyText code>
        const a = 1
      </TypographyText>
      <TypographyText keyboard>
        Ctrl + K
      </TypographyText>
      <TypographyLink href="#">
        查看文档
      </TypographyLink>
    </div>
  </div>
</template>

<style scoped>
.typography-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.typography-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
