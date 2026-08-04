import React, { useState } from 'react';
import { View, Text, Image, Pressable, FlatList, StyleSheet, SafeAreaView } from 'react-native';

// 1. Arreglo de datos actualizado (Precios en COP e imágenes estables)
const PRODUCT_DATA = [
  {
    id: 'p1',
    name: 'Minecraft: Java & Bedrock Edition',
    price: '$ 120.000 COP',
    image: 'https://picsum.photos/seed/minecraft/400/300' 
    // Si tienes la imagen en tu PC, usa esto en lugar de la URL:
    // image: require('./assets/minecraft.png')
  },
  {
    id: 'p2',
    name: 'Marvel Rivals - Starter Pack',
    price: '$ 80.000 COP',
    image: 'https://picsum.photos/seed/marvel/400/300'
  },
  {
    id: 'p3',
    name: 'Balón de Fútbol Profesional',
    price: '$ 150.000 COP',
    image: 'https://picsum.photos/seed/balon/400/300'
  },
  {
    id: 'p4',
    name: 'Guayos de Fútbol Premium',
    price: '$ 350.000 COP',
    image: 'https://picsum.photos/seed/guayos/400/300'
  },
  {
    id: 'p5',
    name: 'Audífonos Inalámbricos Sony WH-CH720N',
    price: '$ 450.000 COP',
    image: 'https://picsum.photos/seed/sony/400/300'
  },
  {
    id: 'p6',
    name: 'Temporizador 555 (Paquete de 10)',
    price: '$ 15.000 COP',
    image: 'https://picsum.photos/seed/555/400/300'
  },
  {
    id: 'p7',
    name: 'Decodificador 74HC138',
    price: '$ 8.000 COP',
    image: 'https://picsum.photos/seed/decoder/400/300'
  },
  {
    id: 'p8',
    name: 'Flip-Flop JK 7473',
    price: '$ 10.000 COP',
    image: 'https://picsum.photos/seed/flipflop/400/300'
  }
];

const ProductCard = ({ product }) => {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.card}>
      {/* 
        Si usas URLs de internet (uri), se hace así: source={{ uri: product.image }}
        Si usas imágenes locales con require(), se hace así: source={product.image}
      */}
      <Image 
        source={typeof product.image === 'string' ? { uri: product.image } : product.image} 
        style={styles.image} 
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}</Text>
        
        <View style={styles.actionContainer}>
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              pressed ? styles.buttonPressed : null
            ]}
            onPress={() => setLikes(likes + 1)}
          >
            <Text style={styles.buttonText}>❤️ Me gusta</Text>
          </Pressable>
          
          <Text style={styles.likesCount}>
            {likes} {likes === 1 ? 'like' : 'likes'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const ProductList = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Catálogo de Productos</Text>
      
      <FlatList
        data={PRODUCT_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
    backgroundColor: '#3D3D3D', // Color de fondo mientras carga la imagen
  },
  infoContainer: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#FFFFFF',
  },
  price: {
    fontSize: 18, // Ligeramente más grande para que el precio en COP resalte
    color: '#4CAF50',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#9370DB',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonPressed: {
    backgroundColor: '#7B68EE',
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  likesCount: {
    fontSize: 14,
    color: '#B0B0B0',
    fontWeight: '500',
  }
});

export default ProductList;