import { Stack } from "expo-router";

export default function RootLayout() {
  return ( 
  <Stack>
  <Stack.Screen name = "index" options= {{ headerTitle: "Home"}}/>
<Stack.Screen name = "naruto" options= {{ headerTitle: "Info. do Personagem"}}/>
</Stack>
);
}
