import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AddItem from '../screens/AddItem';
import ItemList from '../screens/ItemList';
const Stack = createStackNavigator();

const StackNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="AddItem"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="AddItem" component={AddItem} />
        <Stack.Screen name="ItemList" component={ItemList} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default StackNavigation;
