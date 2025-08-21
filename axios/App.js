// import React from 'react';
// import {
//   SafeAreaView,
//   View,
//   StyleSheet,
//   Pressable,
//   Text
// } from 'react-native';
import React from "react";
import { View } from "react-native";
import Post from "./components/Post";   // ✅ default import, no { }

export default function App() {
  return (
    <View>
      <Post />
    </View>
  );
}




// // Import API functions from UserAPI.js
// import { getUserByID, getUsersList, addNewUser } from './services/UserAPI';

// export default function App() {

//   // Function: Fetch all users
//   const callGetUserAPI = () => {
//     getUsersList()
//       .then(response => {
//         console.log('All Users:', response.data); // Log users in console
//       })
//       .catch(error => {
//         console.log('Error fetching users:', error); // Log error if request fails
//       });
//   };

//   // Function: Fetch user by specific ID
//   const callGetUserByIDAPI = (userID) => {
//     getUserByID(userID)
//       .then(response => {
//         console.log(`User ${userID}:`, response.data); // Log fetched user data
//       })
//       .catch(error => {
//         console.log(`Error fetching user ${userID}:`, error); // Log error if request fails
//       });
//   };

//   // Function: Add a new user
//   const callAddUserAPI = () => {
//     let params = { name: 'User 2', userID: 3 }; // Example data to send
//     addNewUser(params)
//       .then(response => {
//         console.log('User Added:', response.data); // Log newly added user
//       })
//       .catch(error => {
//         console.log('Error adding user:', error); // Log error if request fails
//       });
//   };

//   // Reusable button component
//   const AppButton = ({ title, onPress }) => (
//     <Pressable style={styles.button} onPress={onPress}>
//       <Text style={styles.buttonText}>{title}</Text>
//     </Pressable>
//   );

//   // UI rendering
//   return (
//     <View style={styles.container}>
//       <SafeAreaView>

//         {/* Button to add a new user */}
//         <AppButton title="Add User" onPress={callAddUserAPI} />

//         {/* Button to fetch all users */}
//         <AppButton title="Fetch All Users" onPress={callGetUserAPI} />

//         {/* Button to fetch user by ID */}
//         <AppButton
//           title="Fetch User by ID"
//           onPress={() => callGetUserByIDAPI('689f1008e5f55003e8674cc3')}
//         />

//       </SafeAreaView>
//     </View>
//   );
// }

// // Styles for layout and buttons
// const styles = StyleSheet.create({
//   container: {
//     flex: 1, // Fill entire screen
//     justifyContent: 'center', // Center vertically
//     alignItems: 'center', // Center horizontally
//     paddingHorizontal: 20,
//     backgroundColor: '#f5f6fa',
//   },
//   button: {
//     backgroundColor: '#4a90e2', // Blue background
//     paddingVertical: 14,
//     paddingHorizontal: 30,
//     borderRadius: 10, // Rounded corners
//     marginVertical: 8, // Spacing between buttons
//     width: 250, // Button width
//     alignItems: 'center',
//     shadowColor: '#000', // Shadow for iOS
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 4,
//     elevation: 3, // Shadow for Android
//   },
//   buttonText: {
//     color: '#fff', // White text
//     fontSize: 16,
//     fontWeight: '600',
//     letterSpacing: 0.5,
//   },
// });
