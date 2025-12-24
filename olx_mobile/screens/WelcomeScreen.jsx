import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import asyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { setLocalData } from "../redux/slices/auth.slice";

const WelcomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  useEffect(() => {
    const checkLogin = async () => {
      setTimeout(async () => {
        const result = await asyncStorage.getItem("olx-user");
        if (result) {
          dispatch(setLocalData(JSON.parse(result)));
          navigation.replace("home"); 
        } else {
          navigation.replace("login"); 
        }
        setLoading(false);
      }, 2000); 
    };

    checkLogin();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Welcome to OLX</Text>
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
    </View>
  );
};

export default WelcomeScreen;
