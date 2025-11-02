import { ScrollView } from "react-native";
import { Heading, Center, Text, Image, Box, Divider } from "native-base";
import { Header } from "../components";

const NewsDetail = ({ route }) => {
    const params = route.params.item;

    return (
        <>
            <Header title="News" withBack={true} />

            <ScrollView>
                <Box flex={1} bg="white" pb="8">
                    {/* Gambar Utama */}
                    <Image
                        source={{ uri: params.image }}
                        alt="News Image"
                        w="full"
                        h="56"
                    />

                    {/* Konten Berita */}
                    <Box px="4" pt="4">
                        <Text color="gray.800" fontSize="xs" mb="1">
                            10 Oktober 2023
                        </Text>

                        <Heading fontSize="lg" mb="3" color="black" >
                            {params.title}
                        </Heading>
                        <Divider />
                        <Text mt="4" fontSize="sm" lineHeight="lg" color="gray.700" textAlign="justify">
                            {params.content}
                        </Text>
                    </Box>
                </Box>
            </ScrollView>
        </>
    );
};

export default NewsDetail;
