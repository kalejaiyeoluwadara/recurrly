import { Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";

cssInterop(SafeAreaView, { className: "style" });
const Insights = () => {
  return (
    <SafeAreaView className="flex-1 items-center bg-background justify-center">
      <Text className="text-foreground">Insights</Text>
    </SafeAreaView>
  )
}

export default Insights