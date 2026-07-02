import { Link, useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native'
import React from 'react'

const SubDetails = () => {
    const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>SubDetails {id}</Text>
      <Link href="/subscriptions">Back to Subscriptions</Link>
    </View>
  )
}

export default SubDetails