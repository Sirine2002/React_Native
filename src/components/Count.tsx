import { useEffect, useState } from "react"
import { StyleSheet, Text, View } from "react-native";
import MyButton from "./MyButton";

const Count = () => {
    const [count, setCount] = useState(0);
    const incrementCount = () => {
        setCount(count + 1);
    }
    const decrementCount = () => {
        count!=0?setCount(count - 1):0;
    }
    useEffect(() => {
        setCount(100);
    }, []);
    return (
        <View style={styles.container}>

            <MyButton text="+" onClick={incrementCount} color="#064d99ff" size="md"/>

            <Text style={styles.countText}>Count : {count}</Text>

            <MyButton text="_" onClick={decrementCount} color="#064d99ff" size="md" />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    countText: {
        fontSize: 30,
        fontWeight: "bold",
        marginVertical: 30,
        color: "#333",
    },
    buttonsContainer: {
        flexDirection: "row",
        gap: 20,
    },
});
export default Count;
