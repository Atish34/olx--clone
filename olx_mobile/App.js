import { Appbar, PaperProvider } from 'react-native-paper'
import Register from './screens/Register'
import { NavigationContainer } from '@react-navigation/native'
import Login from './screens/Login'
import Home from './screens/Home'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Provider } from 'react-redux'
import reduxStore from './redux/store'
import Checkout from './screens/Checkout'
import Success from './screens/Success'
import WelcomeScreen from './screens/WelcomeScreen'


const App = () => {
  const Stack = createNativeStackNavigator()
  return <Provider store={reduxStore}>
  <PaperProvider>
    <Appbar.Header style={{backgroundColor:"blue"}} >
    <Appbar.Content color='white' title="OLX" />
  </Appbar.Header>

    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name='welcome' component={WelcomeScreen} />
          <Stack.Screen name='login' component={Login} />
          <Stack.Screen name='register' component={Register} />
          <Stack.Screen name='home' component={Home} />
          <Stack.Screen options={{headerShown:true}} name='checkout' component={Checkout} />
          <Stack.Screen options={{headerShown:true}} name='success' component={Success} />
        </Stack.Navigator>
      </NavigationContainer>
  </PaperProvider>
  </Provider>
  
}

export default App
