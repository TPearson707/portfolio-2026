"use client"

import { Box, SimpleGrid, Heading, Image, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

type Project = {
    id: string;
    title: string;
    description: string;
    image?: string;
};

const PROJECTS: Project[] = [
    {
        id: "1",
        title: "Fin-lytics",
        description: "A financial analytics platform for data-driven decision making.",
        image: "/images/finlytics-budgeter.png"
    },
    {
        id: "2",
        title: "Nordic Cal",
        description: "A lightweight Java-based daily nutrition tracking app.",
        image: "/images/NordicCal.png"
    },
    {
        id: "3",
        title: "Navel Matrices",
        description: "A Java-based naval strategy game with a focus on tactical decision-making.",
        image: "/images/navel-matrices.png"
    },
    {
        id: "4",
        title: "Orc Destroyer",
        description: "A C++/SFML-based 2D survival game where players defend against waves of orcs.",
        image: "/images/OrcDestroyer_V0.1.png"
    },
    {
        id: "5",
        title: "Dagon's Reforging",
        description: "A Skyrim Creation Kit mod that provides a new lesser power for the player to use, allowing them to reforge the kill chance of Mehrunes' Razor.",
        image: "/images/UpperBoundValues.jpg"
    },
    {
        id: "6",
        title: "Rainsong Tavern",
        description: "A Skyrim Creation Kit mod that adds a new tavern to the game, complete with a new questline and unique characters.",
        image: "/images/TopDown.png"
    },
];

export default function Projects() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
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
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                    {PROJECTS.map((project) => (
                        <Box
                            key={project.id}
                            borderWidth="1px"
                            borderColor="border"
                            rounded="md"
                            overflow="hidden"
                        >
                            {project.image && (
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width="full"
                                    height="320px"
                                    objectFit="cover"
                                />
                            )}
                            <Box p={4}>
                                <Heading size="md" color="nesRed.500">{project.title}</Heading>
                                <Text color="fg.muted" mt={2}>{project.description}</Text>
                            </Box>
                        </Box>
                    ))}
                </SimpleGrid>
            </Box>
        </Box>
    );
}