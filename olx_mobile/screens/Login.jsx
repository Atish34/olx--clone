import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Card, TextInput } from 'react-native-paper'
import { useState } from 'react'
import asyncStorage from '@react-native-async-storage/async-storage'
import { useDispatch } from 'react-redux'
import { useIsFocused } from '@react-navigation/native'
import { useUserMobileLoginMutation, useUserMobileVerifyOtpMutation } from '../redux/apis/auth.api'
import { setLocalData } from '../redux/slices/auth.slice'

const Login = ({navigation}) => {
  const isFocused = useIsFocused()
  const [show, setShow] = useState(false)
  const dispatch = useDispatch()
  const [signin,{isSuccess:isCustomerSuccess,isError:isCustomerError,isLoading:isCustomerLoading,error:CustomerError,reset}]= useUserMobileLoginMutation()
  const [verifyOtp,{isSuccess,isError,isLoading,error,data}]= useUserMobileVerifyOtpMutation()
   //const [showOtpScreen, setShowOtpScreen] = useState(false)
   const [otp, setOtp] = useState('')
     const [userData, setUserData] = useState({
         userName:"",
     })

     if(isError){
      console.log(error);
      
     }

     const isLogin = async() => {
      const result = await asyncStorage.getItem("olx-user")
      if(result){
        dispatch(setLocalData(JSON.parse(result)))
        navigation.navigate("home")
      }
     }

     const handleLogin = async() => {
      await asyncStorage.setItem("olx-user",JSON.stringify(data))
      navigation.navigate("home")
   }

    // useEffect(()=>{
    //     if(isCustomerSuccess){
    //       setShowOtpScreen(true)
    //     }
    //   },[isCustomerSuccess])
    
    useEffect(()=>{
        if(isSuccess){
          handleLogin()  
        }
      },[isSuccess])
     
    useEffect(()=>{
      isLogin()
    },[])

    useEffect(()=>{
      if(isCustomerSuccess){
        setShow(true)
      }
      return () => setShow(false)
    },[isCustomerSuccess])

    useEffect(()=>{
      if(isFocused){
        reset()
        setUserData({userName:""})
        setOtp(null)
      }
    },[isFocused])
   
  
      // const handleVerifyOtp = () => {
      //   if (otp) {
      //     verifyOtp({ otp, userName: userData.userName });
      //   } else {
      //     console.log('Please enter OTP');
      //   }
      // }
    
  return (
    <View style={{
      padding:20,
      height: Dimensions.get("screen").height,
      justifyContent:"center"
    }}>
      {
       // showOtpScreen
        //isCustomerSuccess
        show
        ?  <Card>
            <Card.Title title="Enter Otp"/>
            <Card.Content style={{gap:10}}>
            <TextInput
                   value={otp}
                   onChangeText={val => setOtp(val)}
                  placeholder="Enter Your Otp"
                  mode="outlined"
                />
              <Button disabled={isLoading} buttonColor='orange'  onPress={val => verifyOtp({...userData,otp})}  mode='contained'>{isLoading ? "please wait..." : "Verify OTP"}</Button>
            </Card.Content>
          </Card>
        : <Card>
            <Card.Title title="Login"/>
            <Card.Content style={{gap:10}}>
            <TextInput
            value={userData.userName}
            onChangeText={val=> setUserData({userName:val})}
                  placeholder="Enter Email or Mobile"
                  mode="outlined"
                />
              <Button disabled={isCustomerLoading} onPress={e=>signin(userData)} buttonColor='black'  mode='contained'>{isCustomerLoading ? "please wait..." : "SignIn"}</Button>
            <Pressable onPress={e=> navigation.navigate("register")}>
            <Text>Create Account</Text>
            </Pressable>
            </Card.Content>
          </Card>
      }
    </View>
  )
}

export default Login

const styles = StyleSheet.create({})