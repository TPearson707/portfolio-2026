"use client"

import { Box, Button, Center, Container, Flex, Field, Heading, Image, Input, Stack, Text, Textarea } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"

import contactPhoto from "@/public/images/contact-photo.png";

interface FormValues {
    fname: string;
    lname: string;
    email: string;
    message: string;
}

export default function Contact() {

    const [visible, setVisible] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>()

    const onSubmit = async (data: FormValues) => {
        const res = await fetch("/api/send", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(data),
        });

        if (res.ok) {
            reset(); // clear form
            // show success message\
            setStatus("success");
        } else {
            // show error message
            setStatus("error");
        }
    }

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
            textAlign="center"
        >

            <Heading size="md" color="nesRed.500" mb={4}>
                Let's Connect!
            </Heading>
            

                <Center minH="80vh" opacity={visible ? 1 : 0} transition="opacity 0.6s ease" bg="bg.panel" borderTopWidth="1px" borderBottomWidth="1px" borderColor="border" rounded="md">
                    <Flex justify="center" alignItems="center" gap={12}>   
                        <Image rounded="md" w="500px" h="500px" src={contactPhoto.src} alt="WFH" />

                        <Container maxW="lg" bg="bg.panel" borderTopWidth="1px" borderBottomWidth="1px" borderColor="border" rounded="md">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Stack gap={4} align="flex-start" maxW="sm">

                                {/* First name last name container */}
                                <Flex gap={4} mt="4">
                                    <Field.Root invalid={!!errors.fname}>
                                        <Field.Label>
                                            First Name
                                        </Field.Label>
                                        <Input 
                                            variant="outline" 
                                            placeholder="First Name..."  
                                            { ...register("fname", { required: "First name is required" })}    
                                        />
                                        <Field.ErrorText>{errors.fname?.message}</Field.ErrorText>
                                    </Field.Root>

                                    <Field.Root invalid={!!errors.lname}>
                                        <Field.Label>
                                            Last Name
                                        </Field.Label>
                                        <Input 
                                            variant="outline" 
                                            placeholder="Last Name..." 
                                            { ...register("lname", { required: "Last name is required" })}
                                        />
                                        <Field.ErrorText>{errors.lname?.message}</Field.ErrorText>
                                    </Field.Root>
                                </Flex>

                                    <Field.Root invalid={!!errors.email}>
                                        <Field.Label>
                                            Email
                                        </Field.Label>
                                        <Input 
                                            variant="outline" 
                                            placeholder="Email..." 
                                            { ...register("email", { required: "Email is required" })}    
                                        />
                                        <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
                                    </Field.Root>

                                <Field.Root invalid={!!errors.message}>
                                    <Field.Label>
                                        Message
                                    </Field.Label>
                                    <Textarea 
                                        variant="outline" 
                                        placeholder="Message..." 
                                        minH={200}
                                        { ...register("message", { required: "Message is required" })}
                                    />
                                    <Field.ErrorText>{errors.message?.message}</Field.ErrorText>
                                </Field.Root>
                                <Button type="submit" loading={isSubmitting} mb={4} colorPalette="nesRed" variant="solid">Send</Button>
                                {status === "success" && <Text color="green.500" mb={4} >Thanks! Your message was sent.</Text>}
                                {status === "error" && <Text color="nesRed.500" mb={4} >Something went wrong. Try again.</Text>}
                            </Stack>
                        </form>
                        </Container>

                    </Flex>
                </Center>
        </Box>
  
    );
}