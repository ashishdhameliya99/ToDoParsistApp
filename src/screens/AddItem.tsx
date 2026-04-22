import { Alert, StyleSheet, Text } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputBox from '../components/InputBox';
import { string } from '../constants/string';
import { hp, rf, wp } from '../constants/responsiveUI';
import { color } from '../../utils/color';
import Button from '../components/Button';
import {
  ParamListBase,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { route } from '../constants/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/slice/userSlice';
import { User } from '../helper/type';
import { RootState } from '../../utils/reduxUtil';

export default function AddItem() {
  const routes = useRoute();

  const { item } = (routes.params as { item: User }) || {};

  const dispatch = useDispatch();
  const [name, setName] = useState(item?.name || '');
  const [email, setEmail] = useState(item?.email || '');
  const [address, setAddress] = useState(item?.address || '');
  const [error, setError] = useState('');

  const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();

  const user = useSelector((state: RootState) => state?.user?.users);

  const handleSubmit = () => {
    setError('');
    if (!name.trim() || !email.trim() || !address.trim()) {
      setError('Please fill in all fields');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    const emailExists = user.some(u => u.email === email);
    if (emailExists) {
      setError('Email is already exist');
      return;
    }

    const formData = { name, email, address };
    dispatch(addItem(formData));

    setName('');
    setEmail('');
    setAddress('');
    Alert.alert('Success', 'Item added successfully!', [
      {
        text: 'OK',
        onPress: () => {
          navigation.navigate(route.itemList);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        {item ? string.addItem.updateItem : string.addItem.addItem}
      </Text>
      <InputBox
        placeholder={string.addItem.name}
        value={name}
        onChangeText={setName}
        style={styles.input}
        selectionColor={color.red}
      />
      <InputBox
        placeholder={string.addItem.email}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        contextMenuHidden={true}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <InputBox
        placeholder={string.addItem.address}
        value={address}
        onChangeText={setAddress}
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Text
        onPress={() => navigation.navigate(route.itemList)}
        style={styles.link}
      >
        {string.addItem.allUser}
      </Text>
      <Button text={item ? 'Update' : 'Add'} onPress={handleSubmit} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: wp(20),
    gap: wp(10),
  },
  input: {
    height: hp(50),
    borderWidth: 1,
    borderColor: color.borderColor,
    borderRadius: 8,
    paddingHorizontal: wp(15),
    backgroundColor: color.liteWhite,
  },
  title: {
    fontSize: rf(20),
    textAlign: 'center',
  },
  error: {
    color: color.red,
    marginBottom: 10,
  },
  link: {
    alignSelf: 'flex-end',
    color: color.liteBlue,
    textDecorationLine: 'underline',
  },
});
