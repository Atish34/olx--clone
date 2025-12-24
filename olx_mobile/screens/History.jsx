import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Card, Searchbar } from 'react-native-paper';
import { useGetMobileUserOrderQuery } from '../redux/apis/user.api';

const History = () => {
  const { data, isLoading, isSuccess, isError, error } = useGetMobileUserOrderQuery();

 
 
  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <View style={{ gap: 10 }}>
      <Searchbar style={{ marginTop: 5 }} placeholder="Search For Dish or Restaurant" />

      {data && (
        <FlatList
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={data} />}
          data={data}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            <Pressable onPress={e => navigate("checkout", { item })}>
              <Card style={{ margin: 20 }}>
                <Card.Cover source={{ uri: item.productImg[0] }} />
                <Card.Content>  
                  <Text>{item.name}</Text>
                  <Text>description: {item.description}</Text>
                  <Text>price: {item.price}</Text>
                  <Text>qty: {item.quantity}</Text>
                  <Text>buyer name: {item.user.name}</Text>
                  <Text>buyer email: {item.user.email}</Text>
                  <Text>buyer mobile: {item.user.mobile}</Text>
                </Card.Content>
              </Card>
            </Pressable>
          )}
        />
      )}
    </View>
  );
};

export default History;

const styles = StyleSheet.create({});
