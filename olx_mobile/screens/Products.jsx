import { Dimensions, FlatList, Image, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Button, Card, TextInput } from 'react-native-paper'
import * as Doc from 'expo-document-picker'
import { useAddMobileUserProductMutation, useDeleteMobileUserProductMutation, useGetMobileUserProductQuery, useUpdateMobileUserProductMutation } from '../redux/apis/user.api'
import { useSelector } from 'react-redux'


const Products = ({navigation}) => {
  const [addProduct,{isSuccess,isLoading}] = useAddMobileUserProductMutation()
  const [deleteProduct,{isSuccess:deleteSuccess}] = useDeleteMobileUserProductMutation()
  const [updateProduct,{isSuccess:updateSuccess,isError,error,isLoading:updateLoading}] = useUpdateMobileUserProductMutation()
  const {data,isLoading:isLoad,refetch} = useGetMobileUserProductQuery()
  const [showForm, setShowForm] = useState(false)
  
  const  userId  = useSelector(state => state.auth.user.userId)
  const filteredProducts = data && data.result.filter((item) => item.user === userId);
  const [selectedProduct, setSelectedProduct] = useState()
  
  const [userData, setUserData] = useState({
    name:"",
    price: "",
    description: "",
    productImg: "",
    quantity: "",
  })

  useEffect(() => {
    if (selectedProduct) {
      setUserData({
        name: selectedProduct.name || "",
        price: selectedProduct.price.toString() || "",
        description: selectedProduct.description || "",
        productImg: selectedProduct.productImg.toString() || "",
        quantity: selectedProduct.quantity.toString() || "",
      });
    }
  }, [selectedProduct]); 

  useEffect(() => {
    if (isSuccess) {      
      setUserData({
        name: "",
        price: "",
        description: "",
        productImg: "",
        quantity: "",
      });
    }
  }, [isSuccess]);
  
  useEffect(() => {
    if (updateSuccess) {
      setSelectedProduct(null); 
      setUserData({  
        name: "",
        price: "",
        description: "",
        productImg: "",
        quantity: "",
      });      
      setShowForm(false);  
    }
  }, [updateSuccess]);
  
  
 
  
  const handleDocs = async () => {
    const result = await Doc.getDocumentAsync({
      type: "*/*", 
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setUserData({ ...userData, productImg: result.assets[0].uri });
    }
  };

  const handleCancel = () => {
    setUserData({ ...userData, productImg: "" });
  }

  
  return (
    <View style={{
      flex:1,
      padding:20,
      height: Dimensions.get("screen").height,
    }}>
        <Button 
        onPress={() => setShowForm(!showForm)} 
        mode="contained-tonal" 
        buttonColor="violet"
      >
        {showForm ? "Hide Form" : "Add New Product"}
      </Button>
      
      { showForm && ( <Card>
        <Card.Title title="Products"/>
        <Card.Content style={{gap:10}}>
        <TextInput
        value={userData.name}
        onChangeText={val => setUserData({...userData,name:val})}
              placeholder="Enter Your Name"
              mode="outlined"
            />
        <TextInput
        value={userData.price}
        onChangeText={val => setUserData({...userData,price:val})}
              placeholder="Enter price"
              mode="outlined"
            />
        <TextInput
        value={userData.description}
        onChangeText={val => setUserData({...userData,description:val})}
              placeholder="Enter description"
              mode="outlined"
            />
        <TextInput
        value={userData.quantity}
        onChangeText={val => setUserData({...userData,quantity:val})}
              placeholder="Enter quantity"
              mode="outlined"
            />
             
          {
          userData.productImg 
          ? <>
          <Image
                source={{ uri: userData.productImg }}
                style={{ width : 100, height: 100, alignSelf: 'center', marginTop: 10 }}
              />
            <Button onPress={handleCancel} mode="contained">
              Cancel
            </Button>
          
              </> 
          :  <>
          <Button onPress={handleDocs} mode="outlined">
            Select Image
          </Button> 
          </>
          }
                    
         <Button onPress={() => {
  if (selectedProduct) {
    const fd = new FormData();
    for (const key in userData) {
      if (key !== "productImg") {
        fd.append(key, userData[key]);
      }
    }
    for (const item of userData.productImg) {
        fd.append("productImg", item)
    }
    updateProduct({ _id: selectedProduct._id, fd });
  } else {
    const formData = new FormData();
    formData.append("name", userData.name);
    formData.append("price", userData.price);
    formData.append("description", userData.description);
    formData.append("quantity", userData.quantity);
    formData.append("productImg", {
      uri: userData.productImg,
      type: "image/jpeg", 
      name: "product.jpg"
    });
        addProduct(formData);
      }
    }} buttonColor={selectedProduct ? 'blue' : 'black'} disabled={selectedProduct ? updateLoading : isLoading} mode='contained'>
      {
      selectedProduct 
      ? (updateLoading ? "please wait...":"Update Product")
      : (isLoading ? "Please wait..." : "Add Product")
      }
    </Button>

    </Card.Content>
    </Card>)
    }
     
         {
         filteredProducts && (
                <FlatList
                  refreshControl={<RefreshControl refreshing={isLoad} onRefresh={refetch} />}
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
                          <View style={{flexDirection: "row", marginTop: 10 }}>
                          <Button onPress={() =>{
                            setShowForm(!showForm) 
                            setSelectedProduct(item)
                          }} buttonColor='orange' mode='contained'>edit</Button>
                          <Button onPress={()=>deleteProduct(item._id)} buttonColor='red' mode='contained'>delete</Button>
                          </View>
                        </Card.Content>
                      </Card>
                  )}
                />
              )}
      
    </View>
  )
}

export default Products

const styles = StyleSheet.create({})