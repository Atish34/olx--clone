import { StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Card, List, MD3Colors } from 'react-native-paper'
import { useSelector } from 'react-redux'
import asyncStorage from '@react-native-async-storage/async-storage'
import { useUserMobileLogoutMutation } from '../redux/apis/auth.api'

const Profile = ({ navigation }) => {
    const { user } = useSelector(state => state.auth)
    const [logout, { isSuccess, isLoading, isError, error }] = useUserMobileLogoutMutation()

  
    const handleLogout = async () => {
        try {
            await asyncStorage.removeItem("olx-user") 
            await logout()  
        } catch (error) {
            console.log("Error during logout:", error) 
        }
    }

    useEffect(() => {
        if (isSuccess) {
            navigation.navigate("login")  // Navigate to login screen after logout
        }
    }, [isSuccess, navigation])

    useEffect(() => {
        if (isError) {
            console.log("Error during logout mutation:", error)
        }
    }, [isError, error])

    return (
        <Card>
            <Card.Content>
                <List.Section>
                    <List.Subheader>Profile</List.Subheader>
                    <List.Item title={user && user.name} />
                    <List.Item title={user && user.email} />
                    <Button
                        onPress={handleLogout}  
                        disabled={isLoading}
                        mode='contained'
                        buttonColor={MD3Colors.error50}>
                        {isLoading ? "Please wait..." : "Logout"}
                    </Button>
                </List.Section>
            </Card.Content>
        </Card>
    )
}

export default Profile

const styles = StyleSheet.create({})
