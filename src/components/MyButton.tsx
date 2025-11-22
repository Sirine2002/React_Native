import React from 'react';
import { Button, View } from 'react-native';
export interface IButton{
    text: string;
    onClick: () => void;
    color: string;
    size: 'sm' | 'md' | 'xl';
}

const MyButton = ({ text, onClick, color,size}:IButton) => { 
    return (
        <View>
            <Button
                title={text}
                onPress={onClick}
                color={color}
            />
        </View>
    );
    
 };
export default MyButton;