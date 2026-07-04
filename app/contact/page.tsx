"use client"

import { Box, Button, Center, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";


export default function Contact() {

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
                THE REAL BARENZIAH
                </Heading>
                <Text color="fg.muted" fontStyle="italic">
                {/* Paste the book passage here */}
                [ book text goes here ]
                </Text>
            </Box>
        </Center>
  
    );
}