import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ConfirmationScreen = ({ navigation, route }) => {
  const { title, author, isbn, publishedDate, genre } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Confirmation</Text>
      <Text style={styles.text}>The following details were submitted:</Text>
      
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.value}>{title}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>Author:</Text>
        <Text style={styles.value}>{author}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>ISBN:</Text>
        <Text style={styles.value}>{isbn}</Text>
      </View>

      <View style={styles.detailContainer}>
        <Text style={styles.label}>Published Date:</Text>
        <Text style={styles.value}>{publishedDate}</Text>
      </View>
      
      <View style={styles.detailContainer}>
        <Text style={styles.label}>Genre:</Text>
        <Text style={styles.value}>{genre}</Text>
      </View>
      
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { padding: 20 },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});

export default ConfirmationScreen;