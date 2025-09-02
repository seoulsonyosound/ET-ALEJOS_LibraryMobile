import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import FormScreen from './screens/formscreen';
import ConfirmationScreen from './screens/confirmationscreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={FormScreen} options={{ title: 'Book Form' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Submission Confirmation' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}