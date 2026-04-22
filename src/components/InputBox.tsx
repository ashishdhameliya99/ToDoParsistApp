import { TextInput, View } from 'react-native';
import React from 'react';
import { InputBoxProps } from '../helper/type';

export default function InputBox({ ...restProps }: InputBoxProps) {
  return (
    <View>
      <TextInput {...restProps} />
    </View>
  );
}
