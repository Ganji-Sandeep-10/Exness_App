import { useEffect } from "react";
import {
    View,
    FlatList,
    TextInput,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { fetchTopMarkets } from "../../../services/binance";
import { useMarketStore } from "../../../store/useMarketStore";
import MarketItem from "../../../components/market/MarketItem";

export default function MarketsScreen() {
    const { markets, setMarkets } = useMarketStore();

    useEffect(() => {
        const loadMarkets = async () => {
            try {
                const data = await fetchTopMarkets();
                setMarkets(data);
            } catch (error) {
                console.log("Error fetching markets:", error);
            }
        };

        loadMarkets();
    }, []);

    if (!markets.length) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }} >
            <TextInput
                placeholder="Search Coin Pairs"
                style={styles.search}
            />

            <FlatList
                data={markets}
                keyExtractor={(item) => item.symbol}
                renderItem={({ item }) => (
                    <MarketItem item={item} />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    search: {
        margin: 16,
        padding: 12,
        backgroundColor: "#f2f2f2",
        borderRadius: 10,
    },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});