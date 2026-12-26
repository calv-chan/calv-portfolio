import { useState } from "react";
import { Box, Button, Card, Flex, Heading, Text } from "@radix-ui/themes";

const copy = {
  en: {
    title: "Lumen Route — connection at risk",
    body: "Your inbound flight is delayed. This may affect your connection. Check options in the app or speak with staff at the transfer desk.",
    primary: "View options",
    secondary: "Transfer desk info",
  },
  "zh-HK": {
    title: "Lumen Route — 轉機可能受影響",
    body: "你的入境航班延誤，可能影響轉機。請在應用程式查看選項，或到轉機櫃台查詢。",
    primary: "查看選項",
    secondary: "轉機櫃台資料",
  },
};

export function LumenFrame() {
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
        Source: work/lumen-route-irregular-ops (illustrative placement)
      </Text>
    </Flex>
  );
}
