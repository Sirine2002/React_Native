import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Pressable } from 'react-native';

interface Task {
    id: string;
    text: string;
}

const ListeTaches = () => {
    const [task, setTask] = useState('');
    const [taskList, setTaskList] = useState<Task[]>([]);

    const handleAddTask = () => {
        if (task.trim() === '') return;

        setTaskList([...taskList, { id: Date.now().toString(), text: task }]);

        setTask('');
    };

    const handleDeleteTask = (id: string) => {
        setTaskList(taskList.filter(task => task.id !== id))
    }

    const renderItem = ({ item }: any) => (
        <TouchableOpacity style={styles.taskItem}
            onPress={() => handleDeleteTask(item.id)} >
            <Text style={styles.taskText}>{item.text}</Text>
            <Text style={styles.deleteButtonText}>🗑️</Text>
        </TouchableOpacity >

    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ma Liste de Tâches</Text>
            <View style={styles.inputContainer} >
                <TextInput
                    style={styles.input}
                    placeholder="Ajouter une tâche ... "
                    value={task}
                    onChangeText={setTask} />

                <Pressable onPress={handleAddTask}>
                    <Text style={styles.ajouterText}>Ajouter</Text>
                </Pressable>
            </View>
            <FlatList
                data={taskList}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />

        </View>
    );
};
export default ListeTaches

const styles = StyleSheet.create({
    container: {},
    title: {
        fontSize: 22,
        alignSelf: 'center',
        top: 10
    },
    inputContainer: {},
    taskItem: {},
    input: {
        fontSize: 20,
        backgroundColor: '#dbd9e5a1',
        top: 20
    },
    taskText: {
        fontSize: 20,
        left: 5,
        top: 10
    },
    deleteButtonText: {
        left: 347,
        top: -23,
        height: 40,
        width: 40,
        borderRadius: 20,
        backgroundColor: '#dbd9e5a1',
        paddingLeft: 7,
        paddingTop: 5,
        fontSize: 20,
    },
    ajouterText: {
        fontSize: 20,
        left: 310,
        paddingLeft: 10,
        top: -18
    },
})