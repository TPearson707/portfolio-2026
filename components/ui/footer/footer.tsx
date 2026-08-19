import { Box, Button, Container, Drawer, Flex, Heading, HStack, IconButton, Link, Portal, Separator, Stack, Text } from "@chakra-ui/react";

import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


const links = [
    { label: "HOME", href: "/"},
    { label: "PROJECTS", href: "/projects" },
    { label: "ABOUT", href: "/about" },
    { label: "CONTACT", href: "/contact" }
]

export default function Footer() {

    return (
        <Flex
            direction="column"
            as="nav"
            position="sticky"
            mt={4}
            top={0}
            zIndex={10}
            bg="bg.panel"
            borderTopWidth="1px"
            borderColor="border"
            px={{ base: 4, md: 8 }}
            align="center"
            justify="space-between"
        >

            <Heading
                size="md"
                color="nesRed.500"
                mt={4}
                mb={4}
                mx="auto"
            >
                You've Reached The End
            </Heading>

            <Container maxW="lg" bg="bg.panel" borderTopWidth="1px" borderBottomWidth="1px" borderColor="border" rounded="md" mb={4}>

                <Text fontSize="sm" color="fg.muted" textAlign="center" py={2}>
                    © {new Date().getFullYear()} Thomas Pearson. All rights reserved.
                </Text>

                <HStack gap="4" alignItems="center" justifyContent="center" pb={2}>
                    <Button asChild size="sm" colorPalette="nesRed">
                        <a href="https://www.linkedin.com/in/thomas-e-pearson/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin />
                        </a>
                    </Button>

                    <Separator orientation="vertical" height="8" />

                    <Button asChild size="sm" colorPalette="nesRed">
                        <a href="https://github.com/TPearson707" target="_blank" rel="noopener noreferrer">
                            <FaGithub />
                        </a>
                    </Button>
                </HStack>
            </Container>

        </Flex>
    );
}