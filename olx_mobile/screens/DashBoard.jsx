import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Card, Searchbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useLazyGetMobilePubliceProductsQuery } from '../redux/apis/public.api';

const DashBoard = () => {
  const { navigate } = useNavigation();
  const [getProduct, { data, isLoading, isSuccess, isError, error }] = useLazyGetMobilePubliceProductsQuery();

  // const orderedProductIds = data?.order?.map(order => order.product.toString());
  // const filteredProducts = data?.result.filter(item => !orderedProductIds.includes(item._id.toString()));

  const [filteredProducts, setFilteredProducts] = useState([]);

 
  useEffect(() => {
    if (data?.order && data?.result) {
      const orderedProductIds = data.order.map(order => order.product?.toString());
      const filteredProducts = data.result.filter(item => item._id && !orderedProductIds.includes(item._id.toString()));
      setFilteredProducts(filteredProducts);
    }
  }, [data]);
 
  useEffect(() => {
    getProduct();
  }, []);

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <View style={{ gap: 10,flex:1 }}>
      <Searchbar style={{ marginTop: 5 }} placeholder="Search For Dish or Restaurant" />

      {filteredProducts && (
        <FlatList
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={getProduct} />}
          data={filteredProducts}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            <Pressable onPress={e => navigate("checkout", { item })}>
              <Card style={{ margin: 20 }}>
                <Card.Cover source={{uri: item.productImg[0]}} />
                <Card.Content>  
                  <Text>{item.name}</Text>
                  <Text>description: {item.description}</Text>
                  <Text>price: {item.price}</Text>
                  <Text>qty: {item.quantity}</Text>
                </Card.Content>
              </Card>
            </Pressable>
          )}          
        />
        
      )}
    </View>
  );
};

export default DashBoard;

const styles = StyleSheet.create({});
