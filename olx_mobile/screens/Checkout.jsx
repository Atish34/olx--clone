import { ActivityIndicator, FlatList, 
     RefreshControl, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Button, Card } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useLazyGetMobilePubliceProductsQuery } from '../redux/apis/public.api';
import { useSelector } from 'react-redux';
import { useOrderMobilePlaceMutation } from '../redux/apis/user.api';

const Checkout = () => {
    const { navigate } = useNavigation();
  const [getProduct, { data:getdata, isLoading }] = useLazyGetMobilePubliceProductsQuery();
  const [placeOrder,{isSuccess,isLoading:isOrderLoading,isError,error}] = useOrderMobilePlaceMutation()
  const  user  = useSelector(state => state.auth.user)
   const [filteredProducts, setFilteredProducts] = useState([]);
  
   
   
    useEffect(() => {
      if (getdata?.order && getdata?.result) {
        const orderedProductIds = getdata.order.map(order => order.product?.toString());
        const filteredProducts = getdata.result.filter(item => item._id && !orderedProductIds.includes(item._id.toString()));
        setFilteredProducts(filteredProducts);
      }
    }, [getdata]);
  
  useEffect(() => {
    getProduct();
    
  }, []);

  useEffect(()=>{
    if(isSuccess){
      navigate("success")
    }
  },[isSuccess])
   
  useEffect(()=>{
    if(isError){
      console.log(error);
      
    }
  },[isError])
   

  if (isLoading) {
    return <ActivityIndicator />;
  }
  if (isOrderLoading) {
    return <ActivityIndicator />;
  }

  const data = filteredProducts[0]
 
  return (
    <View style={{ gap: 10 }}>

      {filteredProducts && (
        <FlatList
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={getProduct} />}
          data={filteredProducts}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            
              <Card style={{ margin: 20 }}>
                <Card.Cover source={{ uri: item.productImg[0] }} />
                <Card.Content>
                  <Text>{item.name}</Text>
                  <Text>description: {item.description}</Text>
                  <Text>price: {item.price}</Text>
                  <Text>qty: {item.quantity}</Text>
                </Card.Content>

               
                {
                    item.user !== user.userId &&
                    <Button onPress={e => placeOrder({data,productId:item._id})} mode='contained'>
  Buy Now
</Button>

                } 

              </Card>
          )}
        />
      )}
    </View>
  );
};

export default Checkout;

const styles = StyleSheet.create({});
