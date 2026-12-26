import { useState } from "react";
import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";

const copy = {
  en: {
    title: "Halden — no classes yet",
    body: "No classes booked yet. Browse nearby sessions or start a small group of your own.",
    primary: "Browse sessions",
    secondary: "Start a group",
  },
  "zh-HK": {
    title: "Halden — 尚未預留課程",
    body: "你還沒有預留課程。可以瀏覽附近的活動，或自己開一個小群組。",
    primary: "瀏覽活動",
    secondary: "開立群組",
  },
};

export function HaldenFrame() {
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
        Source: work/halden-empty-and-push (illustrative placement)
      </Text>
    </Flex>
  );
}
