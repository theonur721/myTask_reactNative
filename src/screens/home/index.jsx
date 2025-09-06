import {FlatList, StyleSheet, View, RefreshControl} from 'react-native';
import FloatActionButton from '../../components/uı/floatActionButton';
import {ADDTASKS} from '../../utils/routes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useState, useCallback} from 'react';
import TaskCard from '../../components/home/taskCard';
import HeaderComponent from '../../components/home/headerComponent';
import {useFocusEffect} from '@react-navigation/native';

const Home = ({navigation}) => {
  const [refreshing, setRefreshing] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [ongoing, setOngoing] = useState(0);
  const [pending, setPending] = useState(0);
  const [complated, setComplated] = useState(0);
  const [cancel, setCancel] = useState(0);

  const getTask = async () => {
    try {
      const savedTask = await AsyncStorage.getItem('tasks');
      if (!savedTask) {
        setTasks([]);
        return;
      }

      const parsed = JSON.parse(savedTask);
      setTasks(parsed);

      let complatedCount = 0;
      let pendingCount = 0;
      let ongoingCount = 0;
      let cancelCount = 0;

      for (const task of parsed) {
        if (task.status === 1) ongoingCount++;
        if (task.status === 2) pendingCount++;
        if (task.status === 3) complatedCount++;
        if (task.status === 4) cancelCount++;
      }

      setOngoing(ongoingCount);
      setPending(pendingCount);
      setComplated(complatedCount);
      setCancel(cancelCount);
    } catch (error) {
      console.log(error);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    getTask();
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      getTask();
    }, []),
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={
          <HeaderComponent
            ongoing={ongoing}
            pending={pending}
            complated={complated}
            cancel={cancel}
          />
        }
        renderItem={({item}) => <TaskCard item={item} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <FloatActionButton onPress={() => navigation.navigate(ADDTASKS)} />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 5,
  },
});
