import { useState } from "react";
import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";

const copy = {
  en: {
    title: "Folio Lane — not selected",
    body: "Not selected. This role has been filled. Update your profile or browse open roles that match your experience.",
    primary: "Update profile",
    secondary: "Browse open roles",
  },
  "zh-HK": {
    title: "Folio Lane — 未獲選",
    body: "未獲選。此職位已有人選。你可以更新檔案，或瀏覽其他符合經驗的職位空缺。",
    primary: "更新檔案",
    secondary: "瀏覽職位空缺",
  },
};

export function FolioFrame() {
  const [locale, setLocale] = useState("en");
  const t = copy[locale];

  return (
    <Flex direction="column" gap="3">
      <Flex gap="2">
        <Button variant={locale === "en" ? "solid" : "soft"} onClick={() => setLocale("en")}>
          EN
        </Button>
        <Button
          variant={locale === "zh-HK" ? "solid" : "soft"}
          onClick={() => setLocale("zh-HK")}
        >
          zh-HK
        </Button>
      </Flex>
      <Card size="3">
        <Flex direction="column" gap="3">
          <Text size="1" color="gray">
            Fictional brand · plain text only
          </Text>
          <Heading size="4">{t.title}</Heading>
          <Text as="p" size="3">
            {t.body}
          </Text>
          <Flex gap="2" wrap="wrap">
            <Button>{t.primary}</Button>
            <Button variant="outline">{t.secondary}</Button>
          </Flex>
        </Flex>
      </Card>
      <Text size="1" color="gray">
        Source: work/folio-lane-rejection (illustrative placement)
      </Text>
    </Flex>
  );
}
