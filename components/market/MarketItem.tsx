import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Market } from "../../types/market";
import { useRouter } from "expo-router";

interface Props {
    item: Market;
}

export default function MarketItem({ item }: Props) {
    const router = useRouter();
    const isPositive = item.priceChangePercent >= 0;

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => router.push(`/markets/${item.symbol}`)}
        >
            <View>
                <Text style={styles.symbol}>{item.baseAsset}</Text>
                <Text style={styles.subText}>{item.baseAsset}/USDT</Text>
            </View>

            <View style={styles.right}>
                <Text style={styles.price}>
                    {item.lastPrice.toFixed(2)}
                </Text>

                <View
                    style={[
                        styles.badge,
                        { backgroundColor: isPositive ? "#16c784" : "#ea3943" },
                    ]}
                >
                    <Text style={styles.badgeText}>
                        {isPositive ? "+" : ""}
                        {item.priceChangePercent.toFixed(2)}%
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 0.5,
        borderColor: "#eee",
    },
    symbol: {
        fontSize: 16,
        fontWeight: "600",
    },
    subText: {
        fontSize: 12,
        color: "#888",
    },
    right: {
        alignItems: "flex-end",
    },
    price: {
        fontSize: 16,
        fontWeight: "600",
    },
    badge: {
        marginTop: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    badgeText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
});