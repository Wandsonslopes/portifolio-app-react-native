import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '@/screens/Home/HomeScreen';
import SkillsScreen from '@/screens/Skills/SkillsScreens';

const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Skills"
        component={SkillsScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
