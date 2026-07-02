import { Link } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Link href="/onboarding">Go to Onboarding</Link>
      <Link href="/sign-in">Go to SignIn</Link>
      <Link href="/sign-up">Go to SignUp</Link>
      <Link href="/subscriptions/spotify">Go to Subscription Details</Link>
      <Link href={{
        pathname: "/subscriptions/[id]",
        params: { id: "netflix" },
      }}>Go to Subscription Details</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
