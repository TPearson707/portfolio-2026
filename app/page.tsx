"use client"

import { useState, useEffect } from "react"
import { Box, Button, Center, Container, DownloadTrigger, Flex, Heading, Link, Text } from "@chakra-ui/react";
import { Autour_One } from "next/font/google";

import { RiDownload2Line } from "react-icons/ri";
import { FaGithub } from "react-icons/fa";

import FeaturedProjects from "@/components/ui/featured-projects/featured-projects"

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
    <Box minH="80vh" opacity={visible ? 1 : 0} transition="opacity 0.6s ease">
      <Box
        maxW="95%"
        mx="auto"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="border"
        rounded="md"
        p={8}
        mt={4}
        textAlign="center"
      >
        <Heading size="lg" color="nesRed.500" mb={4}>
          Thomas Pearson
        </Heading>

        <Heading size="md" color="fg.muted" mb={4}>
          Software Engineer by day | Game Developer by night
        </Heading>

        <Container maxW="lg" bg="bg.panel" borderTopWidth="1px" borderBottomWidth="1px" borderColor="border" rounded="md" mb={4}>
          <Text fontSize={18} color="fg.default">
            I am a full-stack Software Engineer coming up on 2 years of experience with a burning passion for game development. For the past year I have been spending my nights building games in Unity, C++/SFML, and Creation Kit. Welcome to my humble abode!
          </Text>
        </Container>

            <Flex justify="center" gap={4}>

                <Button asChild size="sm" colorPalette="nesRed" variant="outline">
                  <a href="/pdf/ThomasPortfolioResume.pdf" download="ThomasPearsonResume.pdf">
                    <RiDownload2Line /> Resume
                  </a>
                </Button>

              <Button asChild size="sm" colorPalette="nesRed" variant="outline">
                <a href="https://github.com/TPearson707" target="_blank" rel="noopener noreferrer">
                    <FaGithub /> GitHub
                </a>
             </Button>
            </Flex>
      </Box>

      <Box
        maxW="95%"
        mx="auto"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="border"
        rounded="md"
        p={8}
        mt={4}
        textAlign="center"
        justifyContent="center"
      >
        <Heading size="lg" color="nesRed.500" mb={4}>
          Featured Projects
        </Heading>

        <FeaturedProjects/>        
        
      </Box>

    </Box>
  );
}