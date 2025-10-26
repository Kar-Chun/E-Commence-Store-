import { useProductStore } from '@/store/product';
import { Container, VStack, Heading, Box, Input, useColorModeValue, Button, useToast } from '@chakra-ui/react'
import React, { useState } from 'react'

function CreatePage() {
  const [newProduct, setnewProduct] = useState({
    name: "",
    price: "",
    image: ""
  });

  const { createProduct } = useProductStore();
  const toast = useToast();

  const handleAddButton = async () => {
    const { success, message } = await createProduct(newProduct)
    if (success) {
      toast({
        title: "Success",
        description: message,
        status: "success",
        isClosable: true
      })
      setnewProduct({name: "", price: "", image: ""});
    }
    else {
      toast({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true
      })
    }


  }
  return (
    <Container maxW={'container.sm'}>
      <VStack spacing={5}>
        <Heading as={'h1'} size={'2xl'} textAlign={'center'} mb={8}>Create New Product</Heading>
      </VStack>
      <Box w={'full'} bg={("white", "light-gray")} p={6} rounded={'lg'}>
        <VStack spacing={4}>

          <Input
            placeholder='Product Name'
            name='name'
            value={newProduct.name}
            onChange={(e) => setnewProduct({ ...newProduct, name: e.target.value })}
          />

          <Input
            placeholder='Price'
            name='price'
            value={newProduct.price}
            type='number'
            onChange={(e) => setnewProduct({ ...newProduct, price: e.target.value })}
          />

          <Input
            placeholder='Image'
            name='image'
            value={newProduct.image}
            onChange={(e) => setnewProduct({ ...newProduct, image: e.target.value })}
          />

          <Button w={'full'} colorScheme={'blue'} onClick={handleAddButton}>
            Add Product
          </Button>

        </VStack>
      </Box>
    </Container>
  )
}

export default CreatePage