"use client"

import { Box, Button, Center, Container, Flex, Heading, Image, List, Separator, Stack, VStack, Text } from "@chakra-ui/react";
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
            >
                
                <Box textAlign="center">
                <Heading size="md" color="nesRed.500" mb={4}>
                    TOTAL EXPERIENCE GAINED
                </Heading>

                

                <Text color="fg.muted" fontStyle="italic" mb={8}>
                    Whatever that means...    
                </Text> 
                
                </Box>

                <Box pl="1in" pr="1in" pb="1in">
                    <VStack align="stretch" gap={6}>

                        <Box>
                            <Heading size="sm" mb={1.5}>Education...</Heading>
                            <Flex justify="space-between" >
                                <Text fontSize={16} color="fg.default">B.S in Computer Science from Salisbury University</Text>
                                <Text fontSize={16} color="fg.default">2022-2026</Text>
                            </Flex>

                            <Flex justify="space-between">
                                <Text fontSize={16} color="fg.default">Unity Essentials Certificate</Text >
                                <Text fontSize={16} color="fg.default">2026</Text>
                            </Flex>

                            <Flex justify="space-between">
                                <Text fontSize={16} color="fg.default">Unity Junior Programmer Certificate</Text>
                                <Text>Current</Text>
                            </Flex>
                        </Box>

                        <Separator size="md" />

                        <Box>
                            <Heading size="sm" mb={1.5}>Work Experience...</Heading>
                            
                            {/* DDMG */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Full-Stack Web Developer, Delmarva Digital, DE</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">May 2025 to Current</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Developed and maintained my organization's Jira based internal Project Management Application using Angular, TypeScript, ColdFusion, and MariaDB</List.Item>
                                    <List.Item>Debugged and resolved production issues across front-end and back-end layers, improving system reliability and performance using agentic ai (Claude Code) to speed up debugging process.</List.Item>
                                    <List.Item>Wireframed UI layouts using Figma ensuring features align with stakeholder requirements before HTML/CSS implementation, and integrated REST APIs to support business workflows.</List.Item>
                                    <List.Item>Managed feature branches in Git (Fork), handling merge conflicts, and maintaining version control across an agile development environment.</List.Item>
                                    <List.Item>Documented the database schema in DBML using dbdiagram.io, enabling team review and validation, then implemented it in MariaDB.</List.Item>
                                    <List.Item>Implemented JWT-based authentication with role-based access control, enabling user login and profile management while restricting account creation to admins.</List.Item>
                                </List.Root>

                            </Box>

                            {/* SALISBURY LAB ASSISTANT */}
                            <Box>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Computer Science I & II Lab Assistant, Salisbury University, MD</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Aug 2023 to May 2024</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Developed and maintained my organization's Jira based internal Project Management Application using Angular, TypeScript, ColdFusion, and MariaDB</List.Item>
                                    <List.Item>Debugged and resolved production issues across front-end and back-end layers, improving system reliability and performance using agentic ai (Claude Code) to speed up debugging process.</List.Item>
                                    <List.Item>Wireframed UI layouts using Figma ensuring features align with stakeholder requirements before HTML/CSS implementation, and integrated REST APIs to support business workflows.</List.Item>
                                    <List.Item>Managed feature branches in Git (Fork), handling merge conflicts, and maintaining version control across an agile development environment.</List.Item>
                                    <List.Item>Documented the database schema in DBML using dbdiagram.io, enabling team review and validation, then implemented it in MariaDB.</List.Item>
                                    <List.Item>Implemented JWT-based authentication with role-based access control, enabling user login and profile management while restricting account creation to admins.</List.Item>
                                </List.Root>
                            </Box>
                        </Box>

                        <Separator size="md" />

                        <Box>
                            <Heading size="sm" mb={1.5}>Projects...</Heading>

                            {/* FINLYTICS */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Fin-lytics</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Feb 2025 to Dec 2025</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Worked in a team of four engineers to build a budgeting & AI stock analysis platform using React, Javascript, Material UI, FastAPI, SQLAlchemy, AWS, and MySql.</List.Item>
                                    <List.Item>Designed and implemented the stock prediction dashboard using React, and MUI to display AI-generated picks alongside top 5 gainers and losers sourced from FMP; stored using AWS</List.Item>
                                    <List.Item>Implemented FastAPI endpoints and Javascript views to retrieve company snapshots and recent news for user-selected tickers.</List.Item>
                                    <List.Item>Built a JWT authentication service using FastAPI, implementing token generation, validation, and protected route middleware, then integrated it into the React sign-in flow.</List.Item>
                                    <List.Item>Integrated Stripe payment middleware and developed the full subscription UI flow, gating access to the stock prediction service behind paid tiers.</List.Item>
                                </List.Root>

                            </Box>

                            {/* NORDIC CAL */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Nordic Cal</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">April 2025 to May 2025</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Built an Android calorie tracking app in Java using Android Studio and Firebase that lets users search for foods, log meals, and view daily nutrition breakdowns across 17+ macro and micronutrients</List.Item>
                                    <List.Item>Integrated the USDA FoodData Central API using OkHttp to fetch real-time nutrition data, then cached results in Firebase Realtime Database to eliminate redundant API calls for repeated food searches</List.Item>
                                    <List.Item>Designed a meal logging system that stores entries under date-partitioned Firebase paths, enabling per-day retrieval and daily nutrient aggregation on the dashboard.</List.Item>
                                    <List.Item>Built a dynamic dashboard that programmatically renders logged meals and aggregates both macronutrient totals and a full micronutrient card grid, updating on each meal submission</List.Item>
                                    <List.Item>Created a food search modal with an autocomplete adapter backed by a custom FoodSuggestionAdapter, displaying calorie and macro previews before the user confirms a log</List.Item>
                                </List.Root>

                            </Box>

                            {/* NAVAL MATRICES */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Naval Matrices</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Feb 2025 to April 2025</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Designed and developed a multi-threaded networked simulation using Java Swing & AWT, implementing a decoupled Model-View-Controller (MVC) pattern for clean state management</List.Item>
                                    <List.Item>Engineered a Client-Server architecture using raw TCP Sockets, managing real-time data replication and persistent connection lifecycles between distributed clients.</List.Item>
                                    <List.Item>Implemented an asynchronous I/O handler to manage network latency and resolve race conditions between threads.</List.Item>
                                    <List.Item>Managed feature branches in Git (Fork), handling merge conflicts, and maintaining version control across an agile development environment.</List.Item>
                                    <List.Item>Documented the database schema in DBML using dbdiagram.io, enabling team review and validation, then implemented it in MariaDB.</List.Item>
                                    <List.Item>Serialized game data into custom packet formats, optimizing network bandwidth and ensuring deterministic outcome resolution across the 10x10 coordinate matrix</List.Item>
                                </List.Root>
                            </Box>

                            {/* ORC DESTROYER */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Orc Destroyer</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Current</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Building a 2D action game from scratch in C++/SFML, focusing on game engine architecture, entity systems, and AI behavior.</List.Item>
                                    <List.Item>Designed a Meyers Singleton AssetManager with composite key lookups and deleted copy semantics, centralizing texture and animation frame loading across all game entities.</List.Item>
                                    <List.Item>Implemented an Entity-Component class hierarchy with virtual update methods, enabling Player and Orc subclasses to share animation, movement, and stat logic through a common base class.</List.Item>
                                    <List.Item>Developed an enemy AI state machine (Idle → Chase → Attack → Death) using distance-based transitions and dependency injection of the player entity for target tracking.</List.Item>
                                    <List.Item>Engineered player movement with diagonal normalization, directional dashing, and sprite flipping with origin correction for smooth 2D character control.</List.Item>
                                    <List.Item>Designed a stack-based scene manager using a Pushdown Automata (PDA), allowing for state persistence and non-destructive transitions.</List.Item>
                                </List.Root>

                            </Box>

                            {/* DAGONS' REFORGING */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Dagons' Reforging</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">May 2026</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Designed, scripted, and published a configuration mod for Skyrim Special Edition in Bethesda's Creation Kit, released publicly on Nexus Mods.</List.Item>
                                    <List.Item>Implemented a lesser power in Papyrus that opens a runtime menu, allowing players to configure the instakill probability of the Daedric artifact Mehrunes' Razor.</List.Item>
                                    <List.Item>Built the interface using  vanilla MessageBox menus to keep it lightweight.</List.Item>
                                    <List.Item>Packaged scripts and assets into a BSA archive and managed the full release pipeline from Creation Kit build to Nexus Distribution.</List.Item>
                                </List.Root>
                            </Box>

                            {/* RAINSONG TAVERN */}
                            <Box mb={1.5}>
                                <Flex justify="space-between">
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Rainsong Tavern</Text>
                                    <Text fontSize={16} color="fg.default" fontStyle="italic">Current</Text>
                                </Flex>

                                <List.Root pl="0.5in" gap={1}>
                                    <List.Item>Inspired by the Enchanted Forest Chronicles books, I'm designing a quest mod to discover a tavern lost to time for Skyrim using Bethesda's Creation Kit.</List.Item>
                                    <List.Item>The player will find a book within the world which will lead them to an ancient dungeon where they will uncover Rainsong Tavern run by Ashryn under her dragon manager.</List.Item>
                                </List.Root>

                            </Box>

                        </Box>
                    </VStack>
                </Box>

            </Box>

        </Box>
    );
}