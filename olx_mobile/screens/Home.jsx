import {StyleSheet,BackHandler, Alert} from 'react-native'
import {useFocusEffect} from '@react-navigation/native'
import React, { useEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Profile from './Profile'
import History from './History';
import DashBoard from './DashBoard';
import Products from './Products';

const Home = () => {
    const handleBackPress = () => {
        Alert.alert('Exit App','Are you sure you want to exit?',[
            {
                text:'cancel',
                onPress:()=>null,
                style:'cancel'
            },
            {
                text:'Exit',
                onPress:() => BackHandler.exitApp(),
            }
        ]
        )
        return true;
    }

    useFocusEffect(
        React.useCallback(()=>{
            BackHandler.addEventListener('hardwareBackPress',handleBackPress)
        return () => {
            BackHandler.removeEventListener('hardwareBackPress',handleBackPress)
        }
        })
    )

    useEffect(()=>{
       
    },[])
    
    const Tab = createBottomTabNavigator()

    return <>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen
                options={{
                    tabBarIcon: () => <MaterialIcons name="dashboard" size={24} color="black" />
                }}
                name="DashBoard"
                component={DashBoard} />
            <Tab.Screen
                options={{
                    tabBarIcon: () => <FontAwesome name="reorder" size={24} color="black" />
                }}
                name="History"
                component={History} />
            <Tab.Screen
                options={{
                    tabBarIcon: () => <FontAwesome name="product-hunt" size={24} color="black" />
                }}
                name="Products"
                component={Products} />
            <Tab.Screen
                options={{
                    tabBarIcon: () => <MaterialIcons name="account-circle" size={24} color="black" />
                }}
                name="Profile"
                component={Profile} />
        </Tab.Navigator>
    </>
}


export default Home

const styles = StyleSheet.create({})