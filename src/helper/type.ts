import { TextInputProps } from 'react-native';

export interface InputBoxProps extends TextInputProps {}

export interface User {
  name: string;
  email: string;
  address: string;
}
