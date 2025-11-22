import { Image, Text, View } from "react-native";
import MyButton, { IButton } from "./MyButton";

interface ICard {
    imgUrl: string;
    name: string;
    description: string;
    button:IButton;
}
const Card = ({ imgUrl, name, description ,button}: ICard) => {
    return (
        <View>
            <Image source={{ uri: imgUrl }} style={{ width: 100, height: 100 }} />
            <Text>{name}</Text>
            <Text>{description}</Text>
            <MyButton text={button.text} onClick={button.onClick} color={button.color} size={button.size}/>
        </View>
    );
}
export default Card;