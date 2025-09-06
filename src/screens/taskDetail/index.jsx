import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppColors from '../../theme/color';
import {Divider, Button} from '@ui-kitten/components';
import moment from 'moment';
import {setCategory} from '../../utils/function';
import {status, taskValues} from '../../utils/constant';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

const TaskDetail = ({route}) => {
  const {item} = route?.params;
  const navigation = useNavigation();

  // delete butonu taskları silmek için
  const deleteTask = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem('tasks');

      if (!savedTasks) {
        return;
      }

      const tasks = JSON.parse(savedTasks);

      const filteredTasks = tasks.filter(task => task.id !== item.id);

      await AsyncStorage.setItem('tasks', JSON.stringify(filteredTasks));
      console.log('Görev Silindi');

      navigation.goBack();
    } catch (error) {
      console.log('Görev silinirken hata oluştu:', error);
    }
  };

  // update butonları için güncelleme
  const updateTask = async newStatus => {
    try {
      const savedTasks = await AsyncStorage.getItem('tasks');

      if (!savedTasks) {
        return;
      }

      const tasks = JSON.parse(savedTasks);

      const updatedTask = tasks.map(task => {
        if (task.id === item.id) {
          return {
            ...task,
            status: newStatus,
          };
        }
        return task;
      });

      await AsyncStorage.setItem('tasks', JSON.stringify(updatedTask));
      console.log('Görev Güncellendi');

      navigation.goBack();
    } catch (error) {
      console.log('Görev güncellenirken hata oluştu:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.row}>
          <Text style={styles.label}>Title:</Text>
          <Text>{item.title}</Text>
        </View>
        <Divider />
        <View style={styles.row}>
          <Text style={styles.label}>Description:</Text>
          <Text>{item.description}</Text>
        </View>
        <Divider />
        <View style={styles.row}>
          <Text style={styles.label}>Start Date:</Text>
          <Text>{moment(item.startDate).format('YYYY/MM/DD')}</Text>
        </View>
        <Divider />
        <View style={styles.row}>
          <Text style={styles.label}>End Date:</Text>
          <Text>{moment(item.endDate).format('YYYY/MM/DD')}</Text>
        </View>
        <Divider />
        <View style={styles.row}>
          <Text style={styles.label}>Category:</Text>
          <Text>{setCategory(item.category)}</Text>
        </View>
        <Divider />
        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text>
            {taskValues.find(task => task.status === item?.status)?.title}
          </Text>
        </View>
        <Divider />
      </ScrollView>

      <View style={{marginBottom: 45}}>
        <Button
          onPress={() => updateTask(status.PENDING)}
          style={styles.button}
          status="primary">
          START
        </Button>
        <Button
          onPress={() => updateTask(status.COMPLETED)}
          style={styles.button}
          status="success">
          COMPLETED
        </Button>
        <Button
          onPress={() => updateTask(status.CANCEL)}
          style={styles.button}
          status="danger">
          CANCEL
        </Button>
        <Button onPress={deleteTask} style={styles.button} status="warning">
          DELETE
        </Button>
      </View>
    </View>
  );
};

export default TaskDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
    padding: 10,
  },
  button: {
    marginVertical: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: '500',
  },
});
