"use client"

import { useState, useEffect } from "react"
import { Box, Button, Center, Heading, Text } from "@chakra-ui/react";

const SEEN_KEY = "intro-seen"

export default function Home() {
  const [started, setStarted] = useState<boolean | null>(null);
  const [fadingOut, setFadingout] = useState(false);

  useEffect(() => {
    setStarted(sessionStorage.getItem(SEEN_KEY) === "true");
  }, []);

  const handleStart = () => {
    setFadingout(true);                         // fade the title screen out
    setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true"); // remember for this session
      setStarted(true);                         // fade in new content
    }, 600);
  }

  // while we check storage, render nothing to avoid intro flicker
  if (started === null) return null;

  // if user already did intro sequence load home content on reload
  if (started) return <HomeContent />

  return (
    <Box
      p={8}
      animationName={fadingOut ? "fade-out" : "fade-in"}
      animationDuration="slow"
      animationFillMode="forwards"
    >
      <Heading color="nesRed.500">THOMAS — DEV PORTFOLIO</Heading>
      <Text color="fg.muted">Software Engineer · Systems &amp; Games</Text>
      <Button colorPalette="nesRed" mt={4} onClick={handleStart}>
        PRESS START
      </Button>
      <Box bg="bg.panel" borderWidth="1px" borderColor="border" p={4} mt={4}>
        Are you ready to play?
      </Box>
    </Box>
  );
}

function HomeContent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // flip opacity on the next frame so the transition actually runs
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Center minH="80vh" opacity={visible ? 1 : 0} transition="opacity 0.6s ease">
      <Box
        bg="bg.panel"
        borderWidth="1px"
        borderColor="border"
        rounded="md"
        p={8}
        maxW="2xl"
        textAlign="center"
      >
        <Heading size="md" color="nesRed.500" mb={4}>
          THE LUSTY ARGONIAN MAID, V1
        </Heading>
        <Text color="fg.muted" fontStyle="italic">
          {/* Paste the book passage here */}
          [ book text goes here ]
        </Text>
      </Box>
    </Center>
  );
}