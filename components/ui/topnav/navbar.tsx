"use client";

import { useState } from "react";
import { Button, Drawer, Flex, Heading, IconButton, Portal, Stack } from "@chakra-ui/react";
import { LuMenu, LuX } from "react-icons/lu";
import Link from "next/link";

const links = [
  { label: "HOME", href: "/" }, 
  { label: "PROJECTS", href: "/projects" }, 
  { label: "ABOUT", href: "/about" }, 
  { label: "CONTACT", href: "/contact" }, 
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <Flex
      as="nav"
      position="sticky"
      top={0}
      zIndex={10}
      bg="bg.panel"
      borderBottomWidth="1px"
      borderColor="border"
      px={{ base: 4, md: 8 }}
      h={16}
      align="center"
      justify="space-between"
    >
      <Heading size="md" color="nesRed.500" letterSpacing="wide">
        TPEARSON707.DEV
      </Heading>

      {/* Desktop links — hidden below md */}
      <Flex gap={2} align="center" display={{ base: "none", md: "flex" }}>
        {links.map(({label, href}) => (
          <Button
            key={href}
            colorPalette="nesRed"
            variant={label === "CONTACT" ? "solid" : "ghost"}
          >
            <Link href={href}>{label}</Link>
          </Button>
        ))}
      </Flex>

      {/* Mobile hamburger + drawer — hidden at md and up */}
      <Drawer.Root open={open} onOpenChange={(e) => setOpen(e.open)} placement="end">
        <Drawer.Trigger asChild>
          <IconButton
            aria-label="Open menu"
            variant="ghost"
            colorPalette="nesRed"
            display={{ base: "flex", md: "none" }}
          >
            <LuMenu />
          </IconButton>
        </Drawer.Trigger>

        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content bg="bg.panel">
              <Drawer.Header borderBottomWidth="1px" borderColor="border">
                <Drawer.Title color="nesRed.500">MENU</Drawer.Title>
                <Drawer.CloseTrigger asChild>
                  <IconButton aria-label="Close menu" variant="ghost" colorPalette="nesRed" size="sm">
                    <LuX />
                  </IconButton>
                </Drawer.CloseTrigger>
              </Drawer.Header>

              <Drawer.Body>
                <Stack gap={2} mt={4}>
                  {links.map(({label, href}) => (
                    <Button
                      key={href}
                      colorPalette="nesRed"
                      variant={label === "CONTACT" ? "solid" : "ghost"}
                      justifyContent="flex-start"
                    >
                      <Link href={href} onClick={() => setOpen(false)}>
                        {label}
                      </Link>
                    </Button>
                  ))}
                </Stack>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Flex>
  );
}