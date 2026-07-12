import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import "@/global.css";
const SignIn = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Link
        href="/(auth)/SignUp"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        Go to Sign Up
      </Link>
    </View>
  );
};

export default SignIn;
