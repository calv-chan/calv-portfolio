import { Link, Route, Routes } from "react-router-dom";
import { Box, Container, Flex, Heading, Text } from "@radix-ui/themes";
import { LumenFrame } from "./frames/LumenFrame.jsx";
import { HaldenFrame } from "./frames/HaldenFrame.jsx";
import { FolioFrame } from "./frames/FolioFrame.jsx";

export default function App() {
  return (
    <Container size="2" py="6" px="4">
      <Flex direction="column" gap="4">
        <Box>
          <Heading size="6">calv-space — string preview</Heading>
          <Text as="p" color="gray" size="2" mt="1">
            Neutral Radix Themes chrome. Strings from work cases. No real logos, brand fonts, or
            Company X lookalikes.
          </Text>
        </Box>
        <Flex gap="3" wrap="wrap">
          <Link to="/">Home</Link>
          <Link to="/lumen">Lumen Route</Link>
          <Link to="/halden">Halden</Link>
          <Link to="/folio">Folio Lane</Link>
        </Flex>
        <Routes>
          <Route
            path="/"
            element={
              <Text as="p" size="3">
                Open a frame to see case final-strings in UI. Judgment still lives under{" "}
                <code>work/</code>.
              </Text>
            }
          />
          <Route path="/lumen" element={<LumenFrame />} />
          <Route path="/halden" element={<HaldenFrame />} />
          <Route path="/folio" element={<FolioFrame />} />
        </Routes>
      </Flex>
    </Container>
  );
}
