import { Alert, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../utils/reduxUtil';
import { User } from '../helper/type';
import { ParamListBase, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { deleteItem } from '../store/slice/userSlice';
import { route } from '../constants/routes';
import { rf } from '../constants/responsiveUI';
import { color } from '../../utils/color';

export default function ItemList() {
  const user = useSelector((state: RootState) => state?.user?.users);
  console.log('data=====', user);
  const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();
  const dispatch = useDispatch();
  const handleDelete = (eid: string) => {
    Alert.alert('delete', 'r u sure!!', [
      {
        text: 'OK',
        onPress: () => {
          dispatch(deleteItem(eid));
        },
        style: 'destructive',
      },
      {
        text: 'Cancel',
      },
    ]);
  };

  const handleUpdate = (item: User) => {
    navigation.navigate(route.addItem, { item });
    console.log('update data=======', item);
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
      <Text style={styles.address}>{item.address}</Text>
      <View style={styles.button}>
        <Button title="Delete" onPress={() => handleDelete(item.email)} />
        <Button title="Update" onPress={() => handleUpdate(item)} />
      </View>
    </View>
  );
  const emptyList = () => {
    return <Text style={styles.title}>No data</Text>;
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text onPress={() => navigation.goBack()}>Back</Text>
      <FlatList
        data={user}
        renderItem={renderItem}
        ListEmptyComponent={emptyList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  address: {
    fontSize: 14,
    color: '#333',
    marginTop: 8,
    fontStyle: 'italic',
  },
  item: {
    backgroundColor: color.liteWhite,
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  title: {
    fontSize: rf(20),
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
});
