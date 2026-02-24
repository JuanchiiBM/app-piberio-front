import { View, Text } from 'react-native';
import { Button } from 'heroui-native/button';

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-background">
      <Text className="text-2xl font-semibold mb-4">Welcome to App Piberio</Text>
      <Button onPress={() => console.log('Pressed!')}>
        Get Started
      </Button>
    </View>
  );
}
