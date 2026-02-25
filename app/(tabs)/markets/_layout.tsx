import { Stack } from "expo-router";

export default function MarketsLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Markets" }} />
            <Stack.Screen name="[symbol]" options={{ title: "Details" }} />
        </Stack>
    );
}