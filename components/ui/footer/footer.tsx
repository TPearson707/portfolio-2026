import { Box, Button, Container, Drawer, Flex, Heading, IconButton, Link, Portal, Stack } from "@chakra-ui/react";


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
                Navigation
            </Heading>

            <Container maxW="lg" bg="bg.panel" borderTopWidth="1px" borderBottomWidth="1px" borderColor="border" rounded="md" mb={4}>
                <Flex gap={2} align="center" display={{ base: "none", md: "flex" }} justify="space-between">
                    {links.map(({label, href}) => (
                        <Button key={href} colorPalette="nesRed" variant="ghost">
                            <Link href={href} color="nesRed.500" textDecoration="none">{label}</Link>
                        </Button>
                    ))}
                </Flex>
            </Container>

        </Flex>
    );
}