import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from './src/screens/ListScreen';
import FormScreen from './src/screens/FormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="List">
        <Stack.Screen name="List" component={ListScreen} options={{ title: 'Pets em Emergência' }} />
        <Stack.Screen name="Form" component={FormScreen} options={{ title: 'Dados do Pet' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
