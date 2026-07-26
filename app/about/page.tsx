"use client"

import { Box, Button, Center, Container, Flex, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";


export default function About() {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // flip opacity on the next frame so the transition actually runs
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
    }, []);

    return (

        <Box
            maxW="95%"
            mx="auto"
            bg="bg.panel"
            borderWidth="1px"
            borderColor="border"
            rounded="md"
            p={8}
            mt={4}
            alignItems="center"
            textAlign="center"
        >
            {/* <Center minH="80vh" opacity={visible ? 1 : 0} transition="opacity 0.6s ease"> */}
                <Box
                    bg="bg.panel"
                    borderTopWidth="1px"
                    borderBottomWidth="1px"
                    borderColor="border"
                    rounded="md"
                    p={8}
                    maxW="2xl"
                    mx="auto"
                >
                    <Heading size="md" color="nesRed.500" mb={4}>
                        MEET THE TAVERN KEEPER
                    </Heading>
                    <Text color="fg.muted" fontStyle="italic" mb={4}>
                    {/* Paste the book passage here */}
                    Time for a rest, weary traveler.
                    </Text>

                    <Flex>
                        <Box>
                            <Text fontSize={18} color="fg.default" mb={2}>
                                Thanks for stopping by! I'm Thomas Pearson, a Full Stack Software Engineer coming up on 2 years of experience in Software Development and a Bachelor's degree in Computer Science.
                            </Text>

                            <Text fontSize={18} color="fg.default" mb={2}>
                                I do my best to foster a healthy work environment such that everyone can feel included, and heard. I believe this to be a crucial part in maintaining efficiency by boosting the morale of the ones around me, so that together, we may
                                discover the optimal solution to the task at hand. 
                            </Text>

                            <Text fontSize={18} color="fg.default">
                                In my free time I enjoy sipping on earl grey tea whilst reading a romantasy novel from my backlog. Over the past year I've gained an abundance of knowledge pertaining to game engine architecture.
                                Currently, I am working tirelessly to finish my first game Orc Destroyer while simultaneously creating an intricate tavern mod for my favorite game Skyrim! 
                            </Text>
                        </Box>


                    </Flex>
                </Box>
            {/* </Center> */}
        </Box>
    );
}