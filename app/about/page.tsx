"use client"

import { Box, Button, Center, Container, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

import mePhoto from "@/public/images/me.jpg";


export default function About() {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // flip opacity on the next frame so the transition actually runs
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
    }, []);

    return (

        <Box>
            <Box
                maxW="95%"
                mx="auto"
                bg="bg.panel"
                borderWidth="1px"
                borderColor="border"
                rounded="md"
                p={8}
                mt={4}
            >
                {/* <Center minH="80vh" opacity={visible ? 1 : 0} transition="opacity 0.6s ease"> */}

                <Flex 
                    justify="center"
                    gap={12}
                >
                    <Box
                        bg="bg.panel"
                        borderTopWidth="1px"
                        borderBottomWidth="1px"
                        borderColor="border"
                        rounded="md"
                        p={8}
                        maxW="2xl"
                    >
                        <Heading size="md" color="nesRed.500" mb={4}>
                            MEET THE TAVERN KEEPER
                        </Heading>
                        <Text color="fg.muted" fontStyle="italic" mb={4}>
                        {/* Paste the book passage here */}
                        Time for a rest, weary traveler.
                        </Text>

                            <Box>
                                <Text fontSize={18} color="fg.default" mb={2}>
                                    Thanks for stopping by! I'm Thomas Pearson, a Full Stack Software Engineer coming up on 2 years of experience in Software Development and a Bachelor's degree in Computer Science.
                                </Text>

                                <Text fontSize={18} color="fg.default" mb={2}>
                                    I do my best to foster a healthy work environment such that everyone can feel included and heard. I believe this to be a crucial part in maintaining efficiency across the board by boosting the morale of my party members, 
                                    so that together, we may discover an optimized solution to the quest at hand. 
                                </Text>

                                <Text fontSize={18} color="fg.default">
                                    In my free time I enjoy sipping on earl grey whilst reading a romantasy novel from my backlog. Over the past year I've gained an abundance of knowledge pertaining to game engine architecture.
                                    Currently, I am working tirelessly to finish my first game Orc Destroyer while building an intricate tavern mod for my favorite game Skyrim! 
                                </Text>
                            </Box>
                    </Box>


                    <Image
                        src={mePhoto.src}
                        alt="Thomas Pearson"
                        boxSize="500px"        // square, matches your 1:1 photo
                        objectFit="cover"
                        rounded="md"
                        flexShrink={0}         // stop the image from being crushed
                    />

                    </Flex>
                {/* </Center> */}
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
            >

                <Heading size="md" color="nesRed.500" mb={4}>
                    TOTAL EXPERIENCE GAINED
                </Heading>

                <Text color="fg.muted" fontStyle="italic" mb={4}>
                    Whatever that means...    
                </Text> 

            </Box>

        </Box>
    );
}