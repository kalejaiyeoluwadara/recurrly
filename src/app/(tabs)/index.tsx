import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";

cssInterop(SafeAreaView, { className: "style" });
export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center bg-background justify-center">
      <Text className="text-foreground">Home</Text>
      <Link href="/onboarding">Go to Onboarding</Link>
      <Link href="/sign-in">Go to SignIn</Link>
      <Link href="/sign-up">Go to SignUp</Link>
      <Link href="/subscriptions/spotify">Go to Subscription Details</Link>
      <Link href={{
        pathname: "/subscriptions/[id]",
        params: { id: "netflix" },
      }}>Go to Subscription Details</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
